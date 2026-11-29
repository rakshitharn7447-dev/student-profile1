$(document).ready(function () {

  // ----- 1. Dark mode (remembered using localStorage) -----
  if (localStorage.getItem("theme") === "dark") {
    $("body").addClass("dark");
  }
  $("#themeBtn").click(function () {
    $("body").toggleClass("dark");
    localStorage.setItem("theme", $("body").hasClass("dark") ? "dark" : "light");
  });

  // ----- 2. Highlight the current page in the navbar -----
  var page = decodeURIComponent(window.location.pathname.split("/").pop()) || "index.html";
  $("nav a").each(function () {
    if ($(this).attr("href") === page) {
      $(this).addClass("active");
    }
  });

  // ----- 3. Typing effect on the home page -----
  if ($("#typing").length) {
    var text = "Computer Science Engineering Student | Web Developer";
    var i = 0;
    var timer = setInterval(function () {
      $("#typing").text(text.substring(0, i + 1));
      i++;
      if (i === text.length) clearInterval(timer);
    }, 60);
  }

  // ----- 4. Animate skill bars on the resume page -----
  $(".bar-fill").each(function () {
    var level = $(this).data("level");
    $(this).animate({ width: level + "%" }, 1200);
  });

  // ----- 5. Print resume -----
  $("#printBtn").click(function () {
    window.print();
  });

  // ----- 6. Contact form validation -----
  $("#contactForm").submit(function (e) {
    e.preventDefault();
    var name = $("#name").val().trim();
    var email = $("#email").val().trim();
    var msg = $("#message").val().trim();
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    $("#formMsg").removeClass("error success").text("");

    if (name === "" || email === "" || msg === "") {
      $("#formMsg").addClass("error").text("Please fill in all the fields.");
    } else if (!emailPattern.test(email)) {
      $("#formMsg").addClass("error").text("Please enter a valid email address.");
    } else {
      $("#formMsg").addClass("success").text("Thank you, " + name + "! Your message has been noted.");
      this.reset();
    }
  });

  // ----- 7. Edit mode: click Edit, then type directly on the page -----
  // (buttons appear only when the page is opened from your computer,
  //  so they will not show on the hosted website)
  if (window.location.protocol === "file:") {

    $('<style id="editStyle">' +
      '.editable { cursor: text; }' +
      '.editable:hover { outline: 1px dashed var(--accent); }' +
      '.editable:focus { outline: 2px solid var(--accent); background: rgba(47,111,237,0.08); }' +
      '#editBtn, #saveBtn { border: 1px solid var(--border); background: transparent; color: var(--text);' +
      ' padding: 6px 10px; border-radius: 6px; cursor: pointer; }' +
      '#saveBtn { display: none; background: var(--accent); color: #fff; }' +
      '</style>').appendTo("head");

    $('<button id="editBtn" class="no-print">Edit</button>').insertBefore("#themeBtn");
    $('<button id="saveBtn" class="no-print">Save page</button>').insertBefore("#themeBtn");

    var editSelectors = "main h1, main h2, main h3, main p, main li, main td, main th, " +
                        "nav .logo, footer, .skill-top span";
    var editing = false;

    $("#editBtn").click(function () {
      editing = !editing;
      var $els = $(editSelectors).not("#typing, #formMsg");
      if (editing) {
        $els.attr("contenteditable", "true").addClass("editable");
        $(this).text("Done");
        $("#saveBtn").show();
      } else {
        $els.removeAttr("contenteditable").removeClass("editable");
        $(this).text("Edit");
      }
    });

    // Save page: downloads this page with your changes as an HTML file
    $("#saveBtn").click(function () {
      var $clone = $("html").clone();
      $clone.find("[contenteditable]").removeAttr("contenteditable").removeClass("editable");
      $clone.find("#editStyle, #editBtn, #saveBtn").remove();
      $clone.find("body").removeClass("dark");
      $clone.find(".bar-fill").removeAttr("style");
      $clone.find("#typing").text("");
      var html = "<!DOCTYPE html>\n" + $clone[0].outerHTML;
      var blob = new Blob([html], { type: "text/html" });
      var link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = page;
      link.click();
    });
  }

});
