/**
 * form.js — 문의 폼 유효성 검사 + 전송
 *
 * 흐름: [input / focusout / submit 이벤트] → [formState(values, errors, touched, status) 변경]
 *       → [renderForm()으로 에러 메시지 표시·숨김, 성공 메시지 표시]
 */

// ✏️ (보너스) Formspree 주소를 넣으면 실제 이메일이 전송됩니다. 비워 두면 "데모 모드"로 동작합니다.
//    예) 'https://formspree.io/f/abcdwxyz'
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mpprjdzb';

const FORM_FIELDS = ['name', 'email', 'message'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MESSAGE_MIN_LENGTH = 10;

// 필드별 검사 함수: 통과하면 '', 실패하면 에러 문구를 돌려준다
const formValidators = {
  name: (value) => (value.trim() ? '' : '이름을 입력해 주세요.'),
  email: (value) => {
    if (!value.trim()) return '이메일을 입력해 주세요.';
    if (!EMAIL_PATTERN.test(value.trim())) return '올바른 이메일 형식이 아닙니다. (예: name@example.com)';
    return '';
  },
  message: (value) => {
    if (!value.trim()) return '메시지를 입력해 주세요.';
    if (value.trim().length < MESSAGE_MIN_LENGTH) return `메시지는 ${MESSAGE_MIN_LENGTH}자 이상 입력해 주세요.`;
    return '';
  },
};

// { name: 초기값, email: 초기값, message: 초기값 } 객체를 만들어 주는 도우미
const createFieldMap = (initialValue) =>
  Object.fromEntries(FORM_FIELDS.map((field) => [field, initialValue]));

const createInitialFormState = () => ({
  values: createFieldMap(''),
  errors: createFieldMap(''),
  touched: createFieldMap(false), // 사용자가 한 번이라도 건드렸는지
  status: 'idle', // 'idle' | 'submitting' | 'success' | 'error'
});

// 상태(State)
let formState = createInitialFormState();

const setFormState = (partialState) => {
  formState = { ...formState, ...partialState };
  renderForm();
};

// 값 객체 전체를 검사 → { name: '...', email: '', message: '...' }
const validateAll = (values) =>
  Object.fromEntries(
    Object.entries(values).map(([field, value]) => [field, formValidators[field](value)])
  );

/* ---------- 렌더링 ---------- */

const renderForm = () => {
  const { errors, touched, status } = formState;
  const submitButton = document.querySelector('#submit-btn');
  const resultBox = document.querySelector('#form-result');

  // 1) 필드별 에러 메시지 & 테두리 색
  FORM_FIELDS.forEach((field) => {
    const input = document.querySelector(`#${field}`);
    const errorText = document.querySelector(`#${field}-error`);
    const visibleError = touched[field] ? errors[field] : '';

    errorText.textContent = visibleError;
    input.classList.toggle('invalid', Boolean(visibleError));
    input.classList.toggle('valid', touched[field] && !errors[field]);
    input.setAttribute('aria-invalid', String(Boolean(visibleError)));
  });

  // 2) 제출 버튼
  submitButton.disabled = status === 'submitting';
  submitButton.textContent = status === 'submitting' ? '전송 중...' : '메시지 보내기';

  // 3) 결과 메시지 (classList.add / remove 사용)
  resultBox.classList.remove('form-result--success', 'form-result--error');

  if (status === 'success') {
    resultBox.textContent = '메시지가 성공적으로 전송되었습니다! 빠르게 답변드릴게요 😊';
    resultBox.classList.add('form-result--success');
    resultBox.classList.remove('is-hidden');
  } else if (status === 'error') {
    resultBox.textContent = '전송에 실패했습니다. 잠시 후 다시 시도해 주세요.';
    resultBox.classList.add('form-result--error');
    resultBox.classList.remove('is-hidden');
  } else {
    resultBox.textContent = '';
    resultBox.classList.add('is-hidden');
  }
};

/* ---------- 전송 ---------- */

const sendMessage = async (values) => {
  // 데모 모드: 실제 전송 없이 0.8초 기다린 뒤 성공 처리
  if (!FORMSPREE_ENDPOINT) {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return;
  }

  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(values),
  });

  if (!response.ok) {
    throw new Error(`전송 실패 (HTTP ${response.status})`);
  }
};

/* ---------- 이벤트 핸들러 ---------- */

// input: 글자를 입력할 때마다 값과 에러를 갱신 (실시간 검증)
const handleFormInput = (event) => {
  const { name, value } = event.target;
  if (!FORM_FIELDS.includes(name)) return;

  setFormState({
    values: { ...formState.values, [name]: value },
    errors: { ...formState.errors, [name]: formValidators[name](value) },
    status: formState.status === 'submitting' ? 'submitting' : 'idle', // 새로 입력하면 이전 결과 메시지 숨김
  });
};

// focusout: 칸을 벗어나면 "건드림" 처리 → 이때부터 에러가 보인다
const handleFormBlur = (event) => {
  const { name } = event.target;
  if (!FORM_FIELDS.includes(name) || formState.touched[name]) return;

  setFormState({ touched: { ...formState.touched, [name]: true } });
};

// submit: 기본 동작(새로고침) 막기 → 전체 검사 → 통과 시 전송
const handleFormSubmit = async (event) => {
  event.preventDefault();
  const form = event.currentTarget;

  const errors = validateAll(formState.values);
  const hasError = Object.values(errors).some(Boolean);

  setFormState({ errors, touched: createFieldMap(true), status: 'idle' });

  if (hasError) {
    // 첫 번째로 틀린 칸에 커서를 옮겨 준다
    const firstInvalidField = FORM_FIELDS.find((field) => errors[field]);
    document.querySelector(`#${firstInvalidField}`).focus();
    return;
  }

  setFormState({ status: 'submitting' });

  try {
    await sendMessage(formState.values);
    form.reset();
    setFormState({ ...createInitialFormState(), status: 'success' });
  } catch (error) {
    console.error(error);
    setFormState({ status: 'error' });
  }
};

const initContactForm = () => {
  const form = document.querySelector('#contact-form');

  // 이벤트 위임: 폼 하나에 연결해서 세 개의 입력칸 이벤트를 모두 처리
  form.addEventListener('input', handleFormInput);
  form.addEventListener('focusout', handleFormBlur);
  form.addEventListener('submit', handleFormSubmit);

  renderForm();
};
