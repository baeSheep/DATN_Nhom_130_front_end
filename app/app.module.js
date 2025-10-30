var app = angular.module('hadesApp', ['ui.router']);

app.config(['$sceProvider', function($sceProvider) {
    // Disable SCE for development. Don't use this in production!
    $sceProvider.enabled(false);
}]);
