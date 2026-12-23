import getActivePage from "./get-active-page";
import getFolderCount from "./get-folder-count";
import getParams from "./get-params";

Cypress.Commands.addQuery("getActivePage", getActivePage);
Cypress.Commands.addQuery("getFolderCount", getFolderCount);
Cypress.Commands.addQuery("getParams", getParams);
