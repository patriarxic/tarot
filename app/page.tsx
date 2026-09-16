"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocale } from "@/lib";
import { ITarotTriplet } from "@/types";
import { useGameFlow, useCardSelection } from "@/lib";
import {
  Curtains,
  GameHeader,
  DrawSection,
  TarotCard,
  TarotForm,
  GlowingParticles,
  CompletionAnimation,
  ResultsView,
  SiteBackdrop,
} from "@/components";
import { IoClose } from "react-icons/io5";
import styles from "./page.module.scss";

export const TarotGame = () => {
  const { tarot, cardsData } = useLocale();

  const { gamePhase, startDealing, reset: resetGame } = useGameFlow();
  const { selectedCards, isDrawing, drawCards, clearCards } =
    useCardSelection();
  const [showForm, setShowForm] = useState(false);
  const [formDismissed, setFormDismissed] = useState(false);
  const [showCompletion, setShowCompletion] = useState(false);

  const [showResults, setShowResults] = useState(false);
  const [isInIframe, setIsInIframe] = useState(false);
  const [showSiteBackdrop, setShowSiteBackdrop] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const embedded = window.parent !== window;
      setIsInIframe(embedded);
      setShowSiteBackdrop(!embedded);
    }
  }, []);

  // Draw cards handler
  const handleDraw = () => {
    // Pass the triplets for drawing
    drawCards(cardsData.triplets);
    startDealing();
  };

  const handleReset = () => {
    clearCards();
    resetGame();
    setShowForm(false);
    setFormDismissed(false);
    setShowCompletion(false);
    setShowResults(false);
    // Don't close game, just reset cards
  };

  const handleExit = () => {
    clearCards();
    resetGame();
    setShowForm(false);
    setFormDismissed(false);
    setShowCompletion(false);
    setShowResults(false);

    if (typeof window !== "undefined" && window.parent !== window) {
      window.parent.postMessage({ type: "CLOSE_GAME" }, "*");
    }
  };

  // Trigger completion animation when cards are fully revealed
  useEffect(() => {
    if (
      gamePhase === "interactive" &&
      selectedCards.length > 0 &&
      !showCompletion
    ) {
      setShowCompletion(true);
      // Hide after animation completes
      const timer = setTimeout(() => setShowCompletion(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [gamePhase, selectedCards.length, showCompletion]);

  useEffect(() => {
    if (
      gamePhase === "interactive" &&
      selectedCards.length > 0 &&
      !showForm &&
      !formDismissed
    ) {
      const timer = setTimeout(() => {
        setShowForm(true);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [gamePhase, selectedCards.length, showForm, formDismissed]);

  const handleFormClose = () => {
    setShowForm(false);
    setFormDismissed(true);
  };

  const handleFormReopen = () => {
    setShowForm(true);
    setFormDismissed(false);
  };

  const { contactMessage, tripletMeaning } = useMemo(() => {
    if (selectedCards.length === 0)
      return { contactMessage: undefined, tripletMeaning: undefined };

    const firstCardId = selectedCards[0].id;
    const triplet = (cardsData.triplets as ITarotTriplet[]).find((t) =>
      t.cards.some((c) => c.id === firstCardId),
    );

    const message = triplet
      ? `${triplet.product}\n\nCards\n${selectedCards
          .map((card) => `- ${card.name}`)
          .join("\n")}`
      : undefined;

    return {
      contactMessage: message,
      tripletMeaning: triplet?.meaning,
    };
  }, [selectedCards, cardsData.triplets]);

  return (
    <>
      {showSiteBackdrop && <SiteBackdrop />}
      <div
        className={`${styles.tarotGame} ${styles.active} ${
          !isInIframe ? styles.standalone : ""
        }`}
      >
        <Curtains />
        <GlowingParticles />

        <AnimatePresence mode="wait">
          <motion.div
            className={styles.gameContent}
            key={showResults ? "results" : "game-content"}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
              <button
                onClick={handleExit}
                className={styles.closeGameButton}
                aria-label="Close game"
              >
                <IoClose />
              </button>

              {!showResults ? (
                <>
                  <GameHeader
                    phrases={tarot?.fortune?.phrases || []}
                    staticPhrase={
                      selectedCards.length > 0 && gamePhase === "interactive"
                        ? tarot?.instructions?.unlockPrompt
                        : undefined
                    }
                  />

                  {selectedCards.length === 0 && (
                    <DrawSection
                      onDraw={handleDraw}
                      isDrawing={isDrawing}
                      drawText={tarot?.buttons?.draw || "Draw Your Cards"}
                      drawingText={tarot?.buttons?.drawing || "Drawing Cards..."}
                    />
                  )}

                  {selectedCards.length > 0 && (
                    <>
                      {showCompletion && <CompletionAnimation />}
                      <div className={styles.cardsDisplay}>
                        {selectedCards.map((card, index) => (
                          <TarotCard
                            key={card.id}
                            card={card}
                            index={index}
                            gamePhase={gamePhase}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </>
              ) : (
                <ResultsView
                  cards={selectedCards}
                  tripletMeaning={tripletMeaning}
                />
              )}

              {/* Persistent Action Bar */}
              <div className={styles.actionBar}>
                {/* Phase 1: Interactive (Form not submitted) */}
                {!showResults &&
                  selectedCards.length > 0 &&
                  gamePhase === "interactive" && (
                    <>
                      {formDismissed && (
                        <button
                          onClick={handleFormReopen}
                          className={styles.openButton}
                        >
                          {tarot?.form?.buttons?.open ||
                            "Complete your details"}
                        </button>
                      )}

                      <button
                        onClick={handleReset}
                        className={styles.resetButton}
                      >
                        {tarot?.buttons?.reset || "Draw Again"}
                      </button>
                    </>
                  )}

                {/* Phase 2: Results Visible */}
                {showResults && (
                  <>
                    <button
                      onClick={handleReset}
                      className={styles.resetButton}
                    >
                      {tarot?.buttons?.reset || "Draw Again"}
                    </button>
                  </>
                )}

                {/* Always Visible Exit */}
                <button onClick={handleExit} className={styles.exitButton}>
                  {tarot?.buttons?.exit || "Exit"}
                </button>
              </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {showForm && (
        <TarotForm
          contactMessage={contactMessage}
          onSuccess={() => {
            setShowForm(false);
            setFormDismissed(true);
            setShowResults(true);
          }}
          onClose={handleFormClose}
        />
      )}
    </>
  );
};

export default TarotGame;
