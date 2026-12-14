module.exports = function escaperTagHtml(text) {
  const reg = /[&<>]/g;
  return text.replace(
    reg,
    (tag) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
      })[tag],
  );
};
