$(document).ready(function () {
  // A manager highlights direct reports in the same members container.
  $(".manager").on("click", function () {
    $(this).siblings(".report").toggleClass("highlight");
  });

  // .next() selects the contact paragraph immediately after the employee card's name area.
  $(".member").hover(
    function () { $(this).children(".contact").stop(true, true).slideDown(120); },
    function () { $(this).children(".contact").stop(true, true).slideUp(120); }
  );

  // .children() selects only the direct members wrapper of the clicked department.
  $(".dept-title").on("click", function () {
    $(this).next(".members").children(".member").css("background-color", "#e8f5e9");
  });

  // Select a random employee and highlight their sibling employees.
  $("#randomEmployee").on("click", function () {
    const $employees = $(".member.report");
    $employees.removeClass("highlight");
    const randomIndex = Math.floor(Math.random() * $employees.length);
    $employees.eq(randomIndex).addClass("highlight").siblings(".report").addClass("highlight");
  });

  // Traverse to the team parent, then find all members to collapse/expand them.
  $("#toggleTeam").on("click", function () {
    const $team = $("#team").parent().find("#team");
    $team.find(".department").slideToggle();
  });
});
