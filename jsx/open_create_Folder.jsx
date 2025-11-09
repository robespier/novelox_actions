#target illustrator
// Скрипт открывает папку заказа в проводнике Windows.
// Если папка не найдена, предлагает ее создать, а затем создает и открывает ее
// (если ответ 'ДА') или без сообщений завершает свою работу (если ответ 'НЕТ').

var server = '//10.168.60.88/';
var noveloxWork = 'NoveloxWork/';
var totalpackWork = '2000_TOTALPACK/';
var noveloxWorkFolder = new Folder(server + noveloxWork);
var totalpackWorkFolder = new Folder(server + noveloxWork + totalpackWork);
if ((noveloxWorkFolder.exists) && (totalpackWorkFolder.exists)) {
      var order;
      order = prompt('Введите номер заказа...',  '', '     Открыть папку заказа в проводнике Windows');
// Проверяем введено ли что-нибудь
  if (order != null) {
    var pattern = new RegExp('\\d{3,4}\\u002d\\d{3}')
// Проверяем синтаксис номера заказа
    if ((order.length == 7) || (order.length == 8) && (pattern.test(order))) {
// Определяем целевую папку
    switch (order.length) {
      case 7:
        var pattern = new RegExp("\\d{3}\\u002d\\d{3}"); // Шаблон номера заказа
        if (pattern.test(order)) {
          var orderName = new Object();
              orderName.customer = order.substr(0,3);
              orderName.order = order.substr(4,3);
              orderName.character = 3;
          var customerFolderName = getCustomerFolderName(orderName.customer, noveloxWorkFolder, orderName.character);
          var customerFolder = new Folder(noveloxWorkFolder + '/' + customerFolderName);
          if (!customerFolder.exists) { // Проверяем наличие папки заказчика
            var newCustomerName = prompt('Папка заказчика не существует.\nВведите имя нового заказчика русскими буквами.\nВ имени можно использовать пробелы.\nНедопустимые символы +=[]:*?;«,./\<>| будут удалены из имени.',  '', '     Создать папку для нового заказчика');
            if (newCustomerName != null) { // Проверяем введено ли что-нибудь
                if (newCustomerName.length > 0) {
                    customerFolderName = getNewCustomerFolderName(orderName.customer, newCustomerName);
                    customerFolder = new Folder(noveloxWorkFolder + '/' + customerFolderName);
                    customerFolder.create();
                    var orderFolder = new Folder(noveloxWorkFolder + '/' + customerFolderName + '/' + order + '/');
                    var subFolder = new Array('1-In', '2-One', '3-BS', '4-Out', '5-Docs');
                    orderFolder.create();
                    for (var i = 0; i < 5; i++) {
                      var subFolderName = subFolder[i];
                      var newFolder = new Folder(noveloxWorkFolder + '/' + customerFolderName + '/' + order + '/' + subFolderName);
                      newFolder.create();
                    };
                    orderFolder.execute();
                } else {
                    alert('Имя заказчика не введено!');
                };
            };
          } else {
              var orderFolder = new Folder(noveloxWorkFolder + '/' + customerFolderName + '/' + order + '/');
              if (orderFolder.exists) {
                  orderFolder.execute(); // Открываем папку заказа в проводнике Windows
              } else {
                  var newOrder;
                  newOrder = confirm ('Папка заказа не найдена! Создать новый заказ?', false, '     Создать новый заказ с номером ' + order);
                  if (newOrder) {
                    var subFolder = new Array('1-In', '2-One', '3-BS', '4-Out', '5-Docs');
                    orderFolder.create();
                    for (var i = 0; i < 5; i++) {
                      var subFolderName = subFolder[i];
                      var newFolder = new Folder(noveloxWorkFolder + '/' + customerFolderName + '/' + order + '/' + subFolderName);
                      newFolder.create();
                    };
                    orderFolder.execute();
                    };
                };
          };
        };
      break;

      case 8:
      var pattern = new RegExp("\\d{4}\\u002d\\d{3}"); // Шаблон номера заказа
      if (pattern.test(order)) {
        var orderName = new Object();
            orderName.customer = order.substr(0,4);
            orderName.order = order.substr(5,3);
            orderName.character = 4;
        var customerFolderName = getCustomerFolderName(orderName.customer, totalpackWorkFolder, orderName.character);
        var customerFolder = new Folder(totalpackWorkFolder + '/' + customerFolderName);
        if (!customerFolder.exists) { // Проверяем наличие папки заказчика
          var newCustomerName = prompt('Папка заказчика не существует.\nВведите имя нового заказчика русскими буквами.\nВ имени можно использовать пробелы.\nНедопустимые символы +=[]:*?;«,./\<>| будут удалены из имени.',  '', '     Создать папку для нового заказчика');
          if (newCustomerName != null) { // Проверяем введено ли что-нибудь
              if (newCustomerName.length > 0) {
                  customerFolderName = getNewCustomerFolderName(orderName.customer, newCustomerName);
                  customerFolder = new Folder(totalpackWorkFolder + '/' + customerFolderName);
                  customerFolder.create();
                  var orderFolder = new Folder(totalpackWorkFolder + '/' + customerFolderName + '/' + order + '/');
                  var subFolder = new Array('1-In', '2-One', '3-BS', '4-Out', '5-Docs');
                  orderFolder.create();
                  for (var i = 0; i < 5; i++) {
                    var subFolderName = subFolder[i];
                    var newFolder = new Folder(totalpackWorkFolder + '/' + customerFolderName + '/' + order + '/' + subFolderName);
                    newFolder.create();
                  };
                  orderFolder.execute();
              } else {
                  alert('Имя заказчика не введено!');
              };
          };
        } else {
            var orderFolder = new Folder(totalpackWorkFolder + '/' + customerFolderName + '/' + order + '/');
            if (orderFolder.exists) {
                orderFolder.execute(); // Открываем папку заказа в проводнике Windows
            } else {
                var newOrder;
                newOrder = confirm ('Папка заказа не найдена! Создать новый заказ?', false, '     Создать новый заказ с номером ' + order);
                if (newOrder) {
                  var subFolder = new Array('1-In', '2-One', '3-BS', '4-Out', '5-Docs');
                  orderFolder.create();
                  for (var i = 0; i < 5; i++) {
                    var subFolderName = subFolder[i];
                    var newFolder = new Folder(totalpackWorkFolder + '/' + customerFolderName + '/' + order + '/' + subFolderName);
                    newFolder.create();
                  };
                  orderFolder.execute();
                  };
              };
        };
      };
    break;
    };
// Сообщения об ошибках
    } else {
      alert('Некорректный номер заказа!');
    }
  };
} else {
    alert('Папка NoveloxWork или 2000_TOTALPACK недоступна!\nПроверьте подключение к сетевым папкам.');
  };

///////////////////
// Блок функций  //
///////////////////

function getCustomerFolderName(ord, fold, sym) {
  var folderArr = fold.getFiles();
  for (var i = 0; i < folderArr.length; i++) {
    var custFolderName = folderArr[i].name;
    var custNumber = custFolderName.substr(0,sym);
    if (custNumber === ord) {
      var folderName = custFolderName;
    };
  };
  return folderName;
};

function getNewCustomerFolderName(num, name) {
    var custName = cyrillToLatin(name);
    var clearInvalid = custName.replace(/[^a-zA-Z0-9\s]/g, '');
    var customerName = clearInvalid.replace(/ /g, '_');
    var folderName = num + '_' + customerName;
  return folderName;
};

// Транслитерация
var arrru = new Array ('Я','я','Ю','ю','Ч','ч','Ш','ш','Щ','щ','Ж','ж','А','а','Б','б','В','в','Г','г','Д','д','Е','е','Ё','ё','З','з','И','и','Й','й','К','к','Л','л','М','м','Н','н', 'О','о','П','п','Р','р','С','с','Т','т','У','у','Ф','ф','Х','х','Ц','ц','Ы','ы','Ь','ь','Ъ','ъ','Э','э');
var arren = new Array ('Ya','ya','Yu','yu','Ch','ch','Sh','sh','Sh','sh','Zh','zh','A','a','B','b','V','v','G','g','D','d','E','e','E','e','Z','z','I','i','J','j','K','k','L','l','M','m','N','n', 'O','o','P','p','R','r','S','s','T','t','U','u','F','f','H','h','C','c','Y','y','`','`','\'','\'','E', 'e');

function cyrillToLatin(text) {
  for (var a=0; a<arrru.length; a++){
  		var reg = new RegExp(arrru[a], "g");
  		text = text.replace(reg, arren[a]);
      }
  	return text;
};
