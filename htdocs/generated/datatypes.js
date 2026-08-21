'use strict';
 export class DataTypes { 
 static get dataTypes() { 
 return {
  "ARRAY[*] OF Stabur_Modbus_RTU_VarsStruct": {
    "TypeOfElementsName": "Stabur_Modbus_RTU_VarsStruct",
    "Subranges": [
      0
    ],
    "DataType": "ArrayType"
  },
  "ARRAY[*] OF Stabur_System_VarsStruct": {
    "TypeOfElementsName": "Stabur_System_VarsStruct",
    "Subranges": [
      0
    ],
    "DataType": "ArrayType"
  },
  "BOOL": {
    "DataType": "ElementaryType"
  },
  "BYTE": {
    "DataType": "ElementaryType"
  },
  "DINT": {
    "DataType": "ElementaryType"
  },
  "HMI.BorderStyleType": {
    "Values": [
      "Solid",
      "Dash",
      "Dot",
      "None"
    ],
    "DisplayValues": [
      "Непрерывный",
      "Пунктир",
      "Точка",
      "Нет"
    ],
    "Indexes": [
      0,
      1,
      2,
      3
    ],
    "DataType": "EnumeratedType"
  },
  "HMI.GradientColorType": {
    "DataType": "ElementaryType"
  },
  "HMI.HorizontalAlignType": {
    "Values": [
      "Left",
      "Center",
      "Right"
    ],
    "DisplayValues": [
      "Лево",
      "Центр",
      "Право"
    ],
    "Indexes": [
      0,
      1,
      2
    ],
    "DataType": "EnumeratedType"
  },
  "HMI.MouseCursorKinds": {
    "Values": [
      "Standard",
      "Pointer",
      "Crosshair",
      "Text",
      "NotAllowed",
      "Wait",
      "Help",
      "Move"
    ],
    "DisplayValues": [
      "Стандартный",
      "Рука",
      "Перекрестие",
      "Текст",
      "Запрет",
      "Ожидание",
      "Помощь",
      "Перемещение"
    ],
    "Indexes": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "DataType": "EnumeratedType"
  },
  "HMI.ProportionType": {
    "Values": [
      "No",
      "Width",
      "Height",
      "Min",
      "Max"
    ],
    "DisplayValues": [
      "Нет",
      "По ширине",
      "По высоте",
      "По минимальной стороне",
      "По максимальной стороне"
    ],
    "Indexes": [
      0,
      1,
      2,
      3,
      4
    ],
    "DataType": "EnumeratedType"
  },
  "HMI.ResourceType": {
    "DataType": "ElementaryType"
  },
  "HMI.RowStyle": {
    "Fields": {
      "RowHeight": "STRING",
      "BorderThickness": "LREAL",
      "BorderColor": "HMI.SolidColorType",
      "BackgroundColor": "HMI.GradientColorType",
      "BackgroundColorEven": "HMI.GradientColorType",
      "BackgroundColorFilter": "HMI.GradientColorType",
      "FontName": "STRING",
      "FontSize": "BYTE",
      "TextColor": "HMI.SolidColorType",
      "TextColorFilter": "HMI.SolidColorType",
      "FontItalic": "BOOL",
      "FontBold": "BOOL",
      "FontUnderlined": "BOOL"
    },
    "DataType": "StructureType"
  },
  "HMI.ShadowType": {
    "Values": [
      "По_контуру",
      "По_границе_элемента"
    ],
    "DisplayValues": [
      "По контуру",
      "По границе элемента"
    ],
    "Indexes": [
      0,
      1
    ],
    "DataType": "EnumeratedType"
  },
  "HMI.SizeToContentType": {
    "Values": [
      "RealSize",
      "SetSize",
      "Crop",
      "Scroll"
    ],
    "DisplayValues": [
      "Исходный размер",
      "Подогнать",
      "Обрезать",
      "Прокрутить"
    ],
    "Indexes": [
      0,
      1,
      2,
      3
    ],
    "DataType": "EnumeratedType"
  },
  "HMI.SizeType": {
    "Values": [
      "Pixel",
      "Relative"
    ],
    "DisplayValues": [
      "Абсолютно",
      "Относительно"
    ],
    "Indexes": [
      0,
      1
    ],
    "DataType": "EnumeratedType"
  },
  "HMI.SolidColorType": {
    "DataType": "ElementaryType"
  },
  "HMI.TileType": {
    "Values": [
      "No",
      "Tile",
      "Fill",
      "Center"
    ],
    "DisplayValues": [
      "Нет",
      "Мозаика",
      "Заполнение",
      "Центр"
    ],
    "Indexes": [
      0,
      1,
      2,
      3
    ],
    "DataType": "EnumeratedType"
  },
  "HMI.VerticalAlignType": {
    "Values": [
      "Top",
      "Center",
      "Bottom"
    ],
    "DisplayValues": [
      "Верх",
      "Центр",
      "Низ"
    ],
    "Indexes": [
      0,
      1,
      2
    ],
    "DataType": "EnumeratedType"
  },
  "LINT": {
    "DataType": "ElementaryType"
  },
  "LREAL": {
    "DataType": "ElementaryType"
  },
  "Protocols.BitCount": {
    "Values": [
      "Bit7",
      "Bit8"
    ],
    "DisplayValues": [
      "7",
      "8"
    ],
    "Indexes": [
      0,
      1
    ],
    "DataType": "EnumeratedType"
  },
  "Protocols.ModbusBaudRate": {
    "Values": [
      "Speed1200",
      "Speed2400",
      "Speed4800",
      "Speed9600",
      "Speed19200",
      "Speed38400",
      "Speed57600",
      "Speed115200",
      "Speed230400",
      "Speed250000",
      "Speed460800",
      "Speed500000",
      "Speed576000",
      "Speed625000",
      "Speed921600",
      "Speed1000000",
      "Speed1250000",
      "Speed2500000"
    ],
    "DisplayValues": [
      "1200",
      "2400",
      "4800",
      "9600",
      "19200",
      "38400",
      "57600",
      "115200",
      "230400",
      "250000",
      "460800",
      "500000",
      "576000",
      "625000",
      "921600",
      "1000000",
      "1250000",
      "2500000"
    ],
    "Indexes": [
      1200,
      2400,
      4800,
      9600,
      19200,
      38400,
      57600,
      115200,
      230400,
      250000,
      460800,
      500000,
      576000,
      625000,
      921600,
      1000000,
      1250000,
      2500000
    ],
    "DataType": "EnumeratedType"
  },
  "Protocols.Parity": {
    "Values": [
      "None",
      "even",
      "odd"
    ],
    "DisplayValues": [
      "Нет",
      "Чет",
      "Нечет"
    ],
    "Indexes": [
      0,
      1,
      2
    ],
    "DataType": "EnumeratedType"
  },
  "Protocols.StopBits": {
    "Values": [
      "One",
      "OneAndHalf",
      "Two"
    ],
    "DisplayValues": [
      "1",
      "1,5",
      "2"
    ],
    "Indexes": [
      0,
      1,
      2
    ],
    "DataType": "EnumeratedType"
  },
  "Stabur_Modbus_RTU_VarsStruct": {
    "Fields": {
      "Name": "STRING",
      "ReadId": "LINT",
      "ReadPath": "STRING",
      "WriteId": "LINT",
      "WriteGlobalId": "LINT",
      "WritePath": "STRING",
      "CommandCONId": "LINT",
      "StatusForCONId": "LINT"
    },
    "DataType": "StructureType"
  },
  "Stabur_System_VarsStruct": {
    "Fields": {
      "Name": "STRING",
      "ReadId": "LINT",
      "ReadPath": "STRING",
      "WriteId": "LINT",
      "WriteGlobalId": "LINT",
      "WritePath": "STRING",
      "CommandCONId": "LINT",
      "StatusForCONId": "LINT"
    },
    "DataType": "StructureType"
  },
  "STRING": {
    "DataType": "ElementaryType"
  },
  "USINT": {
    "DataType": "ElementaryType"
  }
}
}
}