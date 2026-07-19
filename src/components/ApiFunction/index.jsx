import React, {useMemo, useState} from 'react';
import CodeBlock from '@theme/CodeBlock';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {Check, Copy} from '@phosphor-icons/react';
import {apiCatalog} from '@site/src/data/apiCatalog';
import styles from './styles.module.css';

const labels = {
  ru: {
    description: 'Описание',
    params: 'Параметры',
    returns: 'Возвращает',
    failures: 'Ошибки и причины',
    notes: 'Важно',
    example: 'Пример',
    source: 'Исходник',
    required: 'обязательный',
    optional: 'необязательный',
    copied: 'Скопировано',
    copy: 'Копировать сигнатуру',
    function: 'Функция',
    noParams: 'Параметры не принимает.',
    seeAlso: 'Смотрите также',
  },
  en: {
    description: 'Description',
    params: 'Params',
    returns: 'Returns',
    failures: 'Failures and reasons',
    notes: 'Important',
    example: 'Example',
    source: 'Source',
    required: 'required',
    optional: 'optional',
    copied: 'Copied',
    copy: 'Copy function signature',
    function: 'Function',
    noParams: 'This function has no parameters.',
    seeAlso: 'See also',
  },
};

const realmClass = {
  Shared: styles.shared,
  Server: styles.server,
  Client: styles.client,
};

function localized(value, locale) {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  return value[locale] || value.en || value.ru || '';
}

function TypeLink({type}) {
  const baseType = type.replace(/[?|\[\]]/g, '').split(' ')[0].toLowerCase();
  const wikiTypes = new Set(['angle', 'boolean', 'entity', 'function', 'number', 'player', 'string', 'table', 'vector']);
  if (!wikiTypes.has(baseType)) return <code>{type}</code>;
  return (
    <a href={`https://wiki.facepunch.com/gmod/${baseType}`} target="_blank" rel="noreferrer">
      <code>{type}</code>
    </a>
  );
}

export default function ApiFunction({id}) {
  const {i18n} = useDocusaurusContext();
  const locale = i18n.currentLocale === 'en' ? 'en' : 'ru';
  const l = labels[locale];
  const entry = useMemo(() => apiCatalog.find((item) => item.id === id), [id]);
  const [copied, setCopied] = useState(false);

  if (!entry) return <div className="alert alert--danger">Unknown API entry: {id}</div>;

  const copySignature = async () => {
    try {
      await navigator.clipboard.writeText(entry.signature);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={styles.reference}>
      <div className={styles.badges}>
        {(entry.realm || ['Shared']).map((realm) => (
          <span key={realm} className={`${styles.realm} ${realmClass[realm] || styles.shared}`}>{realm}</span>
        ))}
      </div>

      <button className={styles.signature} type="button" onClick={copySignature} aria-label={l.copy}>
        <code>{entry.signature}</code>
        <span className={styles.kind}>{l.function}</span>
        <span className={styles.copyIcon} aria-hidden="true">
          {copied ? <Check size={16} weight="bold" /> : <Copy size={16} />}
        </span>
        <span className="sr-only" aria-live="polite">{copied ? l.copied : ''}</span>
      </button>

      <section className={styles.section}>
        <h2>{l.description}</h2>
        {(entry.description || []).map((paragraph, index) => <p key={index}>{localized(paragraph, locale)}</p>)}
      </section>

      <section className={styles.section}>
        <h2>{l.params}</h2>
        {entry.params?.length ? (
          <ol className={styles.definitionList}>
            {entry.params.map((param) => (
              <li key={param.name}>
                <div className={styles.term}>
                  <TypeLink type={param.type} />
                  <strong>{param.name}</strong>
                  <span className={styles.requirement}>{param.required ? l.required : l.optional}</span>
                  {param.defaultValue != null && <code className={styles.defaultValue}>default: {String(param.defaultValue)}</code>}
                </div>
                <p>{localized(param.description, locale)}</p>
              </li>
            ))}
          </ol>
        ) : <p className={styles.muted}>{l.noParams}</p>}
      </section>

      <section className={styles.section}>
        <h2>{l.returns}</h2>
        <ol className={styles.definitionList}>
          {(entry.returns || []).map((result, index) => (
            <li key={`${result.type}-${index}`}>
              <div className={styles.term}><TypeLink type={result.type} />{result.name && <strong>{result.name}</strong>}</div>
              <p>{localized(result.description, locale)}</p>
            </li>
          ))}
        </ol>
      </section>

      {!!entry.failures?.length && (
        <section className={styles.section}>
          <h2>{l.failures}</h2>
          <ul className={styles.detailList}>
            {entry.failures.map((failure, index) => <li key={index}>{localized(failure, locale)}</li>)}
          </ul>
        </section>
      )}

      {!!entry.notes?.length && (
        <section className={`${styles.section} ${styles.note}`}>
          <h2>{l.notes}</h2>
          {entry.notes.map((note, index) => <p key={index}>{localized(note, locale)}</p>)}
        </section>
      )}

      <section className={styles.example}>
        <h2>{l.example}</h2>
        <CodeBlock language="lua" title={entry.exampleTitle || 'lua'}>{entry.example}</CodeBlock>
      </section>

      <div className={styles.meta}>
        <span>{l.source}</span>
        <code>{entry.source}</code>
      </div>

      {!!entry.seeAlso?.length && (
        <nav className={styles.related} aria-label={l.seeAlso}>
          <span>{l.seeAlso}</span>
          {entry.seeAlso.map((item) => <Link key={item.href} to={item.href}>{item.label}</Link>)}
        </nav>
      )}
    </div>
  );
}
