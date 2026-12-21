$(function () {

  function initSearchBox() {
    var documents = {};
    var index = null;

    $.getJSON(baseurl + '/search.json?v=' + searchVersion, function (data) {
      data.forEach(function (doc, i) {
        doc.id = i;
        documents[i] = doc;
      });
      index = lunr(function () {
        this.ref('id');
        this.field('title', { boost: 10 });
        this.field('content');
        data.forEach(function (doc) { this.add(doc); }, this);
      });
    });

    $('#search-box').typeahead({
      minLength: 2,
      highlight: true
    }, {
      name: 'pages',
      display: 'title',
      source: function (query, sync) {
        if (!index) {
          sync([]);
          return;
        }
        var results = index.query(function (q) {
          lunr.tokenizer(query).forEach(function (token) {
            index.pipeline.runString(token.toString()).forEach(function (term) {
              q.term(term, { wildcard: lunr.Query.wildcard.TRAILING });
            });
          });
        });
        sync(results.slice(0, 10).map(function (result) {
          return documents[result.ref];
        }));
      }
    });

    $('#search-box').bind('typeahead:select', function (ev, suggestion) {
      window.location.href = suggestion.url;
    });
  }

  function styleContentToMD() {
    $('#markdown-content-container table').addClass('table');
    $('#markdown-content-container img').addClass('img-responsive');
  }

  initSearchBox();
  styleContentToMD();
});
