// filter menu and add article stuff for the blog
// TODO: maybe add keyboard shortcuts later

var articleIdCounter = 11;

function showFilter() {
  var filterMenu = document.getElementById("filterContent");
  if (!filterMenu) return;
  var isHidden =
    filterMenu.style.display === "none" || filterMenu.style.display === "";
  filterMenu.style.display = isHidden ? "block" : "none";
}

function showAddNew() {
  var addArticleForm = document.getElementById("newContent");
  if (!addArticleForm) return;
  var isVisible =
    addArticleForm.style.display === "flex" ||
    addArticleForm.style.display === "block";
  addArticleForm.style.display = isVisible ? "none" : "flex";
}

// when they check/uncheck filter boxes, show or hide articles by type
function filterArticles() {
  var listEl = document.getElementById("articleList");
  if (!listEl) return;

  var wantOpinion = document.getElementById("opinionCheckbox").checked;
  var wantRecipe = document.getElementById("recipeCheckbox").checked;
  var wantUpdate = document.getElementById("updateCheckbox").checked;

  var allArticles = listEl.getElementsByTagName("article");
  for (var i = 0; i < allArticles.length; i++) {
    var item = allArticles[i];
    var articleType = item.className;
    if (articleType.indexOf("opinion") !== -1) {
      item.style.display = wantOpinion ? "" : "none";
    } else if (articleType.indexOf("recipe") !== -1) {
      item.style.display = wantRecipe ? "" : "none";
    } else if (articleType.indexOf("update") !== -1) {
      item.style.display = wantUpdate ? "" : "none";
    }
  }
}

// takes form values and appends a new article to the list w/ right styling
function addNewArticle() {
  var listEl = document.getElementById("articleList");
  var titleBox = document.getElementById("inputHeader");
  var textBox = document.getElementById("inputArticle");

  var heading = titleBox ? titleBox.value.trim() : "";
  if (heading === "") heading = "Untitled";

  var bodyText = textBox ? textBox.value.trim() : "";

  // figure out wich type they picked (default to opinion if nothing selected)
  var cssClass = "opinion";
  var labelText = "Opinion";
  if (document.getElementById("recipeRadio").checked) {
    cssClass = "recipe";
    labelText = "Recipe";
  } else if (document.getElementById("lifeRadio").checked) {
    cssClass = "update";
    labelText = "Update";
  }

  var newArt = document.createElement("article");
  newArt.setAttribute("class", cssClass);
  newArt.id = "a" + articleIdCounter;
  articleIdCounter = articleIdCounter + 1;

  var tagSpan = document.createElement("span");
  tagSpan.className = "marker";
  tagSpan.appendChild(document.createTextNode(labelText));
  newArt.appendChild(tagSpan);

  var titleEl = document.createElement("h2");
  titleEl.appendChild(document.createTextNode(heading));
  newArt.appendChild(titleEl);

  var textPara = document.createElement("p");
  textPara.appendChild(document.createTextNode(bodyText));
  newArt.appendChild(textPara);

  var readMorePara = document.createElement("p");
  var readMoreLink = document.createElement("a");
  readMoreLink.setAttribute("href", "moreDetails.html");
  readMoreLink.appendChild(document.createTextNode("Read more..."));
  readMorePara.appendChild(readMoreLink);
  newArt.appendChild(readMorePara);

  listEl.appendChild(newArt);

  // re-run filter so new one shows/hides based on current checkboxes
  // (otherwise the new article might not match the filter state)
  filterArticles();

  // clear form for next entry
  titleBox.value = "";
  textBox.value = "";
  document.getElementById("opinionRadio").checked = false;
  document.getElementById("recipeRadio").checked = true;
  document.getElementById("lifeRadio").checked = false;
}

// expose to global so onclick in html can find them
window.showFilter = showFilter;
window.showAddNew = showAddNew;
window.filterArticles = filterArticles;
window.addNewArticle = addNewArticle;

// hide filter menu on load (so it only shows when they click the button)
function setupOnLoad() {
  var fm = document.getElementById("filterContent");
  if (fm) fm.style.display = "none";
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setupOnLoad);
} else {
  setupOnLoad();
}
