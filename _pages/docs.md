---
title: Documentation
permalink: /docs/
sectionid: docs
---

The OpenLISEM documentation is hosted on Read the Docs and embedded below.

<p class="text-center">
    <a class="btn btn-primary" href="https://openlisem.readthedocs.io/en/latest/" target="_blank" role="button">
        <i class="fa fa-external-link" aria-hidden="true"></i> Open the documentation in a new tab
    </a>
</p>

<form action="https://openlisem.readthedocs.io/en/latest/search.html" method="get" target="_blank" class="form-inline" style="margin: 15px 0;">
    <div class="form-group">
        <input type="search" name="q" class="form-control" placeholder="Search the OpenLISEM documentation" size="40">
    </div>
    <button type="submit" class="btn btn-default">
        <i class="fa fa-search" aria-hidden="true"></i> Search docs
    </button>
</form>

<style>
.rtd-embed {
    width: 100%;
    height: calc(100vh - 160px);
    min-height: 600px;
    border: 1px solid #ddd;
    border-radius: 4px;
    background: #fff;
}
</style>
<iframe class="rtd-embed" id="rtd-frame" src="https://openlisem.readthedocs.io/en/latest/" title="OpenLISEM documentation (Read the Docs)"></iframe>
<script>
// Deep links: /docs/#<page> loads that page in the embedded documentation,
// e.g. /docs/#quick-start/setup-%26-installation/
(function () {
    var page = window.location.hash.substring(1);
    if (page) {
        var src = 'https://openlisem.readthedocs.io/en/latest/' + page;
        if (src.charAt(src.length - 1) !== '/') { src += '/'; }
        document.getElementById('rtd-frame').src = src;
    }
})();
</script>

<p>
    Looking for the documentation of the LISEM / LISEM Hazard software instead?
    See the <a href="{{ "/lisem/" | relative_url }}">LISEM docs</a>.
</p>
