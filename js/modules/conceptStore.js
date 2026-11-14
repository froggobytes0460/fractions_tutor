// Provides search/get over the builtin concept library.
window.TinyTutor = window.TinyTutor || {};

(function () {
  function getAll() {
    return window.TinyTutor.BUILTIN_CONCEPTS;
  }

  function getById(id) {
    return getAll().find((c) => c.id === id) || null;
  }

  function search(query) {
    const q = (query || "").trim().toLowerCase();
    if (!q) return getAll();
    return getAll().filter((c) => {
      return (
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.oneLiner.toLowerCase().includes(q)
      );
    });
  }

  window.TinyTutor.conceptStore = {
    getAll,
    getById,
    search
  };
})();
