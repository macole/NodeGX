import React from 'react';
import { t } from '@noodl-core-ui/i18n';
import css from './InputLabelSection.module.scss';

export interface InputLabelSectionProps {
  label: string;
}

export function InputLabelSection({ label }: InputLabelSectionProps) {
  return <div className={css['Root']}>{t(label)}</div>;
}
