
import { Question, QuestionType, ParagraphContext } from './types';

export const PARAGRAPHS: ParagraphContext[] = [
  {
    id: 'para-b',
    title: 'Đoạn văn b (Paragraph b)',
    content: '"The value of grandparents to children should not be underestimated. The report shows the need for the government to address the importance of grandparents in future policy and legislation. It also demonstrates the need to amend the Children Act 1989 to remove the obstacle that requires the biological family to ask permission prior to making an application to the court for contact. Especially when a family is going through difficulties, it is important that the children can turn to someone who is not directly involved and is calm and relaxed, and that person is often a grandparent."'
  },
  {
    id: 'para-c',
    title: 'Đoạn văn c (Paragraph c)',
    content: '"To have a society that is family-friendly, anti-discrimination laws will need to be introduced. Parenting would become a school subject, staircases would be rebuilt so that buggies and prams could access any building and advertising for sweets and non-educational toys would be forbidden. Companies would be forced to only employ people who can travel to work in less than forty minutes and there would also be a thirty-five-hour working week and more holidays. In a world like this, there would be less divorce and crime, but we would be earning and producing less."'
  },
  {
    id: 'para-matching',
    title: 'Phần 2: Phân loại đoạn văn',
    content: 'Dựa trên các đoạn văn a, b, c. Lưu ý: Đoạn văn a thường mô tả định nghĩa gia đình truyền thống/hạt nhân.'
  },
  {
    id: 'para-1',
    title: 'Đoạn văn 1',
    content: 'Nicholson defines the traditional family as ‘the unit of parents with children who live together’. The bond between husband and wife is seen as particularly important, and the family feels itself to be separate from other kin. This family group is often referred to as the nuclear family.'
  },
  {
    id: 'para-2',
    title: 'Đoạn văn 2',
    content: 'Traditional families have disadvantages:\nBecause both partners now tend to work, they have tremendous time pressures...\nChildren who are the victims of abuse by parents have relatively little opportunity...\nTraditional families place a heavy burden of expectation on the partners...\nHowever, traditional families do have some advantages:\nTheir small size tends to encourage intimacy...\nTraditional families can be economically successful...'
  },
  {
    id: 'para-3',
    title: 'Đoạn văn 3',
    content: 'Having someone else’s child stay overnight is quite a responsibility. Some children begin having sleepovers with friends during the early school years... It is important not to start too early... When there is a sleepover at your house, be prepared with some strategies...'
  }
];

export const QUESTIONS: Question[] = [
  // SECTION 1: Para B
  {
    id: 1,
    contextId: 'para-b',
    text: "The paragraph says ‘The value of grandparents to children should not be underestimated’. Is this the same as saying that the value of grandparents to children is very important?",
    type: QuestionType.YES_NO,
    options: ['Yes', 'No']
  },
  {
    id: 2,
    contextId: 'para-b',
    text: "Which sentence expresses a similar idea to the first sentence, but with more detail?",
    type: QuestionType.TEXT_INPUT,
    placeholder: "Nhập câu văn hoặc ý chính...",
    hint: "Gợi ý: Tìm câu nhấn mạnh vai trò của ông bà khi gia đình gặp khó khăn."
  },
  {
    id: 3,
    contextId: 'para-b',
    text: "Which sentence is the topic sentence?",
    type: QuestionType.TEXT_INPUT,
    placeholder: "Nhập câu chủ đề..."
  },
  // SECTION 1: Para C
  {
    id: 4,
    contextId: 'para-c',
    text: "Identify the introduction, the main body, and the conclusion of this paragraph.",
    type: QuestionType.TEXT_INPUT,
    placeholder: "Viết ngắn gọn các phần..."
  },
  {
    id: 5,
    contextId: 'para-c',
    text: "Which of these three parts gives you the most important information?",
    type: QuestionType.MULTIPLE_CHOICE,
    options: ['Introduction', 'Main Body', 'Conclusion']
  },
  {
    id: 6,
    contextId: 'para-c',
    text: "What does ‘friendly’ mean in the context of 'family-friendly'?",
    type: QuestionType.TEXT_INPUT,
    placeholder: "Giải thích ý nghĩa từ 'friendly'..."
  },
  // SECTION 2: Matching
  {
    id: 7,
    contextId: 'para-matching',
    text: "Which paragraph states cause and effect? (nêu nguyên nhân và kết quả)",
    type: QuestionType.PARAGRAPH_SELECT,
    options: ['a', 'b', 'c']
  },
  {
    id: 8,
    contextId: 'para-matching',
    text: "Which paragraph develops an argument? (phát triển một lập luận)",
    type: QuestionType.PARAGRAPH_SELECT,
    options: ['a', 'b', 'c']
  },
  {
    id: 9,
    contextId: 'para-matching',
    text: "Which paragraph gives information/a description? (đưa ra thông tin/mô tả)",
    type: QuestionType.PARAGRAPH_SELECT,
    options: ['a', 'b', 'c']
  },
  // SECTION 2: Headings
  {
    id: 10,
    contextId: 'para-1',
    text: "Hãy viết tiêu đề ngắn gọn cho Đoạn văn 1:",
    type: QuestionType.TEXT_INPUT,
    placeholder: "Nhập tiêu đề..."
  },
  {
    id: 11,
    contextId: 'para-2',
    text: "Hãy viết tiêu đề ngắn gọn cho Đoạn văn 2:",
    type: QuestionType.TEXT_INPUT,
    placeholder: "Nhập tiêu đề..."
  },
  {
    id: 12,
    contextId: 'para-3',
    text: "Hãy viết tiêu đề ngắn gọn cho Đoạn văn 3:",
    type: QuestionType.TEXT_INPUT,
    placeholder: "Nhập tiêu đề..."
  }
];
