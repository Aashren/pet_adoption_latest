// frontend/app.js
(function(){
  angular.module('PetApp', [])
    .directive('fileModel', ['$parse', function($parse){
      return {
        restrict: 'A',
        link: function(scope, element, attrs){
          var model = $parse(attrs.fileModel);
          var modelSetter = model.assign;
          element.bind('change', function(){
            scope.$apply(function(){
              modelSetter(scope, element[0].files[0]);
            });
          });
        }
      };
    }])
    .controller('MainCtrl', ['$http', '$window', function($http, $window){
      const vm = this;
      vm.pets = [];
      vm.loading = false;
      vm.form = { name:'', age:'', type:'', description:'', imageFile: null };

      const API_BASE = 'http://localhost:5000/api';

      vm.loadPets = function(){
        vm.loading = true;
        $http.get(API_BASE + '/pets').then(function(res){
          vm.pets = res.data;
        }).catch(function(err){
          console.error('Load pets error', err);
          vm.pets = [];
        }).finally(function(){ vm.loading = false; });
      };

      // upload helper: returns promise resolving to { url, public_id } or rejects
      function uploadImage(file){
        if(!file) return Promise.resolve({ url: '' });
        const fd = new FormData();
        fd.append('image', file);
        return $http.post(API_BASE + '/upload', fd, {
          transformRequest: angular.identity,
          headers: { 'Content-Type': undefined }
        }).then(res => res.data);
      }

      vm.submitForm = function(){
        if(!vm.form.name || !vm.form.type || !vm.form.age) {
          alert('Please fill required fields');
          return;
        }
        // If image exists, upload then create pet
        uploadImage(vm.form.imageFile).then(function(uploadResp){
          const petObj = {
            name: vm.form.name,
            age: Number(vm.form.age),
            type: vm.form.type,
            description: vm.form.description,
            image: uploadResp && uploadResp.url ? uploadResp.url : ''
          };
          return $http.post(API_BASE + '/pets', petObj);
        }).then(function(){
          vm.form = { name:'', age:'', type:'', description:'', imageFile: null };
          // clear file input element value
          const fileInputs = document.querySelectorAll('input[type="file"]');
          fileInputs.forEach(i=>i.value = '');
          vm.loadPets();
        }).catch(function(err){
          console.error('Add pet error', err);
          alert('Failed to add pet. Check backend console.');
        });
      };

      vm.adopt = function(id){
        if(!confirm('Mark as adopted (delete)?')) return;
        $http.delete(API_BASE + '/pets/' + id).then(function(){
          vm.loadPets();
        }).catch(function(err){
          console.error('Delete error', err);
          alert('Failed to delete pet');
        });
      };

      // initial load
      vm.loadPets();
    }]);
})();
