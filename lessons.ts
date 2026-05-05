import { Lesson, ExerciseType, Exercise } from './types';

export const LESSONS: Lesson[] = [
  {
    id: 'ser-estar',
    title: 'Ser vs Estar',
    description: 'Սովորեք «լինել» բայի երկու ձևերը իսպաներենում:',
    progress: 0,
    exercises: [
      {
        id: 'ser-estar-theory',
        type: ExerciseType.THEORY,
        question: 'Քերականություն: Ser vs Estar',
        theoryText: 'Իսպաներենում «լինել» բայի երկու ձև կա:\n\n**SER** — օգտագործվում է մշտական հատկանիշների համար (մասնագիտություն, ծագում, բնավորություն): \n*Օրինակ: Yo soy profesor.*\n\n**ESTAR** — օգտագործվում է ժամանակավոր վիճակների և գտնվելու վայրի համար: \n*Օրինակ: Yo estoy cansado.*',
      },
      {
        id: 'ser-1',
        type: ExerciseType.PUZZLE,
        question: 'Ես բժիշկ եմ (ser)',
        translation: 'Yo soy médico',
        options: ['soy', 'Yo', 'médico', 'estoy'],
        answer: ['Yo', 'soy', 'médico']
      },
      {
        id: 'estar-1',
        type: ExerciseType.PUZZLE,
        question: 'Ես տանն եմ (estar)',
        translation: 'Yo estoy en casa',
        options: ['estoy', 'casa', 'Yo', 'en', 'soy'],
        answer: ['Yo', 'estoy', 'en', 'casa']
      },
      {
        id: 'ser-2',
        type: ExerciseType.MULTIPLE_CHOICE,
        question: 'Ella ___ inteligente.',
        options: ['es', 'está'],
        answer: 'es'
      },
      {
        id: 'estar-2',
        type: ExerciseType.MULTIPLE_CHOICE,
        question: 'El café ___ caliente.',
        options: ['es', 'está'],
        answer: 'está'
      },
      {
        id: 'ser-3',
        type: ExerciseType.PUZZLE,
        question: 'Նրանք Իսպանիայից են',
        translation: 'Ellos son de España',
        options: ['España', 'de', 'son', 'Ellos'],
        answer: ['Ellos', 'son', 'de', 'España']
      },
      {
        id: 'estar-3',
        type: ExerciseType.PUZZLE,
        question: 'Մենք Մադրիդում ենք',
        translation: 'Estamos en Madrid',
        options: ['Madrid', 'Estamos', 'en', 'en la'],
        answer: ['Estamos', 'en', 'Madrid']
      }
    ]
  },
  {
    id: 'negative',
    title: 'Ժխտական նախադասություններ',
    description: 'Ինչպես ասել «ՈՉ» իսպաներենում:',
    progress: 0,
    exercises: [
      {
        id: 'neg-theory',
        type: ExerciseType.THEORY,
        question: 'Քերականություն: Ժխտում',
        theoryText: 'Իսպաներենում ժխտումը կառուցվում է շատ պարզ. **NO** մասնիկը դրվում է բայից ԱՌԱՋ:\n\n*Օրինակ: Yo no hablo español.*\n(Ես չեմ խոսում իսպաներեն)',
      },
      {
        id: 'neg-1',
        type: ExerciseType.PUZZLE,
        question: 'Ես միս չեմ ուտում',
        translation: 'Yo no como carne',
        options: ['como', 'carne', 'no', 'Yo'],
        answer: ['Yo', 'no', 'como', 'carne']
      },
      {
        id: 'neg-2',
        type: ExerciseType.PUZZLE,
        question: 'Նա այստեղ չի աշխատում',
        translation: 'Ella no trabaja aquí',
        options: ['aquí', 'trabaja', 'Ella', 'no'],
        answer: ['Ella', 'no', 'trabaja', 'aquí']
      },
      {
        id: 'neg-3',
        type: ExerciseType.MULTIPLE_CHOICE,
        question: 'No ___ (yo) el libro.',
        options: ['tengo', 'tienes', 'tiene'],
        answer: 'tengo'
      },
      {
        id: 'neg-4',
        type: ExerciseType.PUZZLE,
        question: 'Մենք չենք հասկանում',
        translation: 'No comprendemos',
        options: ['comprendemos', 'No', 'Yo'],
        answer: ['No', 'comprendemos']
      },
      {
        id: 'neg-5',
        type: ExerciseType.PUZZLE,
        question: 'Նրանք տանը չեն',
        translation: 'No están en casa',
        options: ['están', 'No', 'en', 'casa', 'son'],
        answer: ['No', 'están', 'en', 'casa']
      }
    ]
  },
  {
    id: 'por-para',
    title: 'Por vs Para',
    description: '«For» բառի երկու ձևերը:',
    progress: 0,
    exercises: [
      {
        id: 'pp-theory',
        type: ExerciseType.THEORY,
        question: 'Քերականություն: Por vs Para',
        theoryText: 'Համառոտ կանոն:\n\n**PARA** — Նպատակ կամ Ստացող (Ու՞մ համար: Ինչու՞ համար:): \n*Օրինակ: Es para ti.*\n\n**POR** — Պատճառ, Տեղ (միջով), Ժամանակ: \n*Օրինակ: Gracias por todo.*',
      },
      {
        id: 'pp-1',
        type: ExerciseType.PUZZLE,
        question: 'Սա քեզ համար է',
        translation: 'Es para ti',
        options: ['para', 'ti', 'Es', 'por'],
        answer: ['Es', 'para', 'ti']
      },
      {
        id: 'pp-2',
        type: ExerciseType.PUZZLE,
        question: 'Շնորհակալություն օգնության համար',
        translation: 'Gracias por la ayuda',
        options: ['ayuda', 'por', 'la', 'Gracias', 'para'],
        answer: ['Gracias', 'por', 'la', 'ayuda']
      },
      {
        id: 'pp-3',
        type: ExerciseType.MULTIPLE_CHOICE,
        question: 'Estudio ___ aprender.',
        options: ['por', 'para'],
        answer: 'para'
      },
      {
        id: 'pp-4',
        type: ExerciseType.MULTIPLE_CHOICE,
        question: 'Pasamos ___ el parque.',
        options: ['por', 'para'],
        answer: 'por'
      },
      {
        id: 'pp-5',
        type: ExerciseType.PUZZLE,
        question: 'Ես աշխատում եմ գումարի համար',
        translation: 'Trabajo por dinero',
        options: ['dinero', 'por', 'Trabajo', 'para'],
        answer: ['Trabajo', 'por', 'dinero']
      },
      {
        id: 'pp-6',
        type: ExerciseType.PUZZLE,
        question: 'Բաժակ սուրճի համար',
        translation: 'Una taza para café',
        options: ['café', 'taza', 'Una', 'para', 'por'],
        answer: ['Una', 'taza', 'para', 'café']
      }
    ]
  },
  {
    id: 'venir-ir',
    title: 'Venir vs Ir',
    description: 'Շարժում դեպի և հակառակ:',
    progress: 0,
    exercises: [
      {
        id: 'vi-theory',
        type: ExerciseType.THEORY,
        question: 'Քերականություն: Venir vs Ir',
        theoryText: 'Տարբերությունը ուղղության մեջ է:\n\n**IR** — գնալ խոսողից ՀԵՌՈՒ (այնտեղ): \n*Օրինակ: Voy al cine.*\n\n**VENIR** — գալ ԴԵՊԻ խոսողը (այստեղ): \n*Օրինակ: ¿Vienes a mi casa?*',
      },
      {
        id: 'vi-1',
        type: ExerciseType.PUZZLE,
        question: 'Ես գնում եմ դպրոց',
        translation: 'Voy a la escuela',
        options: ['escuela', 'la', 'a', 'Voy', 'Vengo'],
        answer: ['Voy', 'a', 'la', 'escuela']
      },
      {
        id: 'vi-2',
        type: ExerciseType.PUZZLE,
        question: 'Արի երեկույթին',
        translation: 'Ven a la fiesta',
        options: ['fiesta', 'la', 'a', 'Ven', 'Ve'],
        answer: ['Ven', 'a', 'la', 'fiesta']
      },
      {
        id: 'vi-3',
        type: ExerciseType.MULTIPLE_CHOICE,
        question: '¿Quieres ___ conmigo? (այնտեղ)',
        options: ['ir', 'venir'],
        answer: 'ir'
      },
      {
        id: 'vi-4',
        type: ExerciseType.PUZZLE,
        question: 'Նրանք գալիս են վաղը',
        translation: 'Ellos vienen mañana',
        options: ['mañana', 'vienen', 'Ellos', 'van'],
        answer: ['Ellos', 'vienen', 'mañana']
      },
      {
        id: 'vi-5',
        type: ExerciseType.PUZZLE,
        question: 'Մենք տուն ենք գնում',
        translation: 'Vamos a casa',
        options: ['casa', 'a', 'Vamos', 'Venimos'],
        answer: ['Vamos', 'a', 'casa']
      },
      {
        id: 'vi-6',
        type: ExerciseType.MULTIPLE_CHOICE,
        question: 'Yo ___ a Madrid el lunes.',
        options: ['voy', 'vengo'],
        answer: 'voy'
      }
    ]
  }
];
