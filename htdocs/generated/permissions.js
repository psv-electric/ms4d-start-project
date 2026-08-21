'use strict';
 export class Permissions { 
 static get globalPermissions () { 
 return {
  "CallProgram": {
    "category": "Доступ",
    "displayName": "Вызов программы",
    "kind": 5,
    "refName": "CallProgram",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "ChangeISLogSettings": {
    "category": "Журнал ИБ",
    "displayName": "Изменение параметров журнала ИБ",
    "kind": 1,
    "refName": "ChangeISLogSettings",
    "requirePassword": false,
    "rights": {
      "_IS_Administrator": 1
    }
  },
  "ClearISLog": {
    "category": "Журнал ИБ",
    "displayName": "Очистка журнала ИБ",
    "kind": 1,
    "refName": "ClearISLog",
    "requirePassword": false,
    "rights": {
      "_IS_Administrator": 1
    }
  },
  "Control": {
    "category": "Общие",
    "displayName": "Управление",
    "kind": 0,
    "refName": "Control",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "DataTableEdit": {
    "category": "Таблицы",
    "displayName": "Редактирование ячеек таблицы",
    "kind": 2,
    "refName": "DataTableEdit",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "DataTableFilter": {
    "category": "Таблицы",
    "displayName": "Использование фильтров в таблице",
    "kind": 2,
    "refName": "DataTableFilter",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "DataTableSave": {
    "category": "Таблицы",
    "displayName": "Экспорт таблицы",
    "kind": 2,
    "refName": "DataTableSave",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "DirectoryAdd": {
    "category": "Справочники",
    "displayName": "Добавление записи справочника",
    "kind": 2,
    "refName": "DirectoryAdd",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "DirectoryDelete": {
    "category": "Справочники",
    "displayName": "Удаление записи справочника",
    "kind": 2,
    "refName": "DirectoryDelete",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "DirectoryEdit": {
    "category": "Справочники",
    "displayName": "Редактирование записи справочника",
    "kind": 2,
    "refName": "DirectoryEdit",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "DirectoryFilter": {
    "category": "Справочники",
    "displayName": "Использование фильтров в справочнике",
    "kind": 2,
    "refName": "DirectoryFilter",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "ExportISLogMessages": {
    "category": "Журнал ИБ",
    "displayName": "Экспорт сообщений журнала ИБ",
    "kind": 1,
    "refName": "ExportISLogMessages",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "IntervalsSettings": {
    "category": "Графики",
    "displayName": "Настройка интервалов",
    "kind": 2,
    "refName": "IntervalsSettings",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "JournalAck": {
    "category": "Сообщения",
    "displayName": "Квитирование сообщения",
    "kind": 2,
    "refName": "JournalAck",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "JournalGroupAck": {
    "category": "Сообщения",
    "displayName": "Групповое квитирование сообщений",
    "kind": 2,
    "refName": "JournalGroupAck",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "JournalPrint": {
    "category": "Сообщения",
    "displayName": "Печать сообщений",
    "kind": 2,
    "refName": "JournalPrint",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "JournalSave": {
    "category": "Сообщения",
    "displayName": "Экспорт сообщений",
    "kind": 2,
    "refName": "JournalSave",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "JournalUseFilters": {
    "category": "Сообщения",
    "displayName": "Использование фильтров в журнале",
    "kind": 2,
    "refName": "JournalUseFilters",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "Login": {
    "category": "Доступ",
    "displayName": "Вход в систему",
    "kind": 3,
    "refName": "Login",
    "requirePassword": false,
    "rights": {
      "_All": 9
    }
  },
  "ManageMarksAndPosters": {
    "category": "Доступ",
    "displayName": "Управление метками и плакатами",
    "kind": 2,
    "refName": "ManageMarksAndPosters",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "OpenWindow": {
    "category": "Доступ",
    "displayName": "Открытие окна",
    "kind": 0,
    "refName": "OpenWindow",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "PenGroupsCreate": {
    "category": "Графики",
    "displayName": "Создание групп перьев",
    "kind": 2,
    "refName": "PenGroupsCreate",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "PrintISLogMessages": {
    "category": "Журнал ИБ",
    "displayName": "Печать сообщений журнала ИБ",
    "kind": 1,
    "refName": "PrintISLogMessages",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "ReadUsers": {
    "category": "Администрирование",
    "displayName": "Чтение пользователей",
    "kind": 1,
    "refName": "ReadUsers",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "ReadValue": {
    "category": "Доступ",
    "displayName": "Чтение значения",
    "kind": 4,
    "refName": "ReadValue",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "StandardIntervalsSelect": {
    "category": "Графики",
    "displayName": "Выбор стандартных интервалов",
    "kind": 2,
    "refName": "StandardIntervalsSelect",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "TrendAddPens": {
    "category": "Графики",
    "displayName": "Изменение состава перьев",
    "kind": 2,
    "refName": "TrendAddPens",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "TrendChangePens": {
    "category": "Графики",
    "displayName": "Изменение настройки перьев",
    "kind": 2,
    "refName": "TrendChangePens",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "TrendPrint": {
    "category": "Графики",
    "displayName": "Печать графика",
    "kind": 2,
    "refName": "TrendPrint",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "TrendSave": {
    "category": "Графики",
    "displayName": "Экспорт графика",
    "kind": 2,
    "refName": "TrendSave",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "ViewISLog": {
    "category": "Журнал ИБ",
    "displayName": "Просмотр журнала ИБ",
    "kind": 1,
    "refName": "ViewISLog",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  },
  "WriteValue": {
    "category": "Доступ",
    "displayName": "Запись значения",
    "kind": 4,
    "refName": "WriteValue",
    "requirePassword": false,
    "rights": {
      "_All": 1
    }
  }
} 
 }
 static get objectsPermissions () { 
 return {
  "40475": {
    "parentId": 89
  }
} 
 }
 static get logActionTry () { 
 return {
  "_All": false,
  "_IS_Administrator": false
} 
 }
}