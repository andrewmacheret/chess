export default class ChessHuman {
  isHuman() {
    return true;
  }

  async requestMove(fen) {
    // do nothing... wait for the human to drag or click a piece
    return {};
  }

  choosePromotion(source, target, choices) {
    // lets do this the easy way for now
    // black's choices are lowercase, but let either case work
    const labels = choices.map((choice) => choice.toUpperCase());
    while (true) {
      const answer = prompt(
        `Choose one of the following promotion options:\n${labels.join(", ")}`,
        labels[labels.length - 1]
      );

      // user chose to cancel
      if (!answer) {
        return null;
      }

      // user chose a valid option, we're done, otherwise try again
      const index = labels.indexOf(answer.trim().toUpperCase());
      if (index >= 0) {
        return { source, target, promotion: choices[index] };
      }
    }
  }
}
