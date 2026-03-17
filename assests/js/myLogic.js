import Keycloak from './keycloak.js';

var keycloak = new Keycloak('./keycloak.json');

function initKeycloak() {
    keycloak.init({
        onLoad: 'login-required',
        redirectUri: window.location.href
    }).then(function(authenticated) {
        if (!authenticated) {
            keycloak.login({ redirectUri: window.location.href });
            return;
        }
        constructTableRows(keycloak.idTokenParsed);
        pasteToken(keycloak.token);
    }).catch(function(error) {
        console.error('Keycloak init failed', error);
        alert('failed to initialize: ' + error);
    });
}
window.initKeycloak = initKeycloak;

function constructTableRows(keycloakToken) {
    document.getElementById('row-username').innerHTML = keycloakToken.preferred_username;
    document.getElementById('row-firstName').innerHTML = keycloakToken.given_name;
    document.getElementById('row-lastName').innerHTML = keycloakToken.family_name;
    document.getElementById('row-name').innerHTML = keycloakToken.name;
    document.getElementById('row-email').innerHTML = keycloakToken.email;
}

function pasteToken(token){
    document.getElementById('ta-token').value = token;
    document.getElementById('ta-refreshToken').value = keycloak.refreshToken;
}

var refreshToken = function() {
    keycloak.updateToken(-1)
    .then(function(){
        document.getElementById('ta-token').value = keycloak.token;
        document.getElementById('ta-refreshToken').value = keycloak.refreshToken;
    });
}
window.refreshToken = refreshToken;

var logout = function() {
    keycloak.logout({"redirectUri":"http://localhost:9091/logout.html"});
}
window.logout = logout;
