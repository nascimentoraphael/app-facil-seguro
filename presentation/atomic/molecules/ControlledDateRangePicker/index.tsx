import { fontSizes } from '@/theme';
import { Control, FieldValues, Path, useController } from 'react-hook-form';
import { StyleSheet, TextStyle, View, ViewStyle } from 'react-native';
import CalendarPicker from 'react-native-calendar-picker';
import { CustomText, FormError } from '../../atoms';

type ControlledDateRangePickerProps<T extends FieldValues> = {
  control: Control<T>;
  /** nome do campo de início no RHF (ex: 'initialDate') */
  startName: Path<T>;
  /** nome do campo de fim no RHF (ex: 'endDate') */
  endName: Path<T>;
  /** texto do label acima do calendário */
  label?: string;
  /** largura do calendário em px (ou passe via calendarWidth) */
  width?: number;
  /** estilos e textos */
  containerStyle?: ViewStyle;
  labelStyle?: TextStyle;
  /** textos PT-BR (pode sobrescrever se quiser) */
  months?: string[];
  weekdays?: string[];
  previousTitle?: string;
  nextTitle?: string;
  /** Cores usadas nas marcações do range */
  colors?: {
    primary: string; // cor principal (seleção)
    white?: string; // fallback: '#FFF'
    text?: string; // cor de texto padrão
  };
  /** Datas limite (opcional) */
  minDate?: Date;
  maxDate?: Date;
  /** Desabilitar seleção */
  disabled?: boolean;
  /** Callback opcional quando o range mudar */
  onRangeChange?: (start: Date | null, end: Date | null) => void;
};

export function ControlledDateRangePicker<T extends FieldValues>({
  control,
  startName,
  endName,
  label = 'Selecione um intervalo',
  width,
  containerStyle,
  labelStyle,
  months = [
    'Janeiro',
    'Fevereiro',
    'Março',
    'Abril',
    'Maio',
    'Junho',
    'Julho',
    'Agosto',
    'Setembro',
    'Outubro',
    'Novembro',
    'Dezembro',
  ],
  weekdays = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
  previousTitle = 'Anterior',
  nextTitle = 'Próximo',
  colors = { primary: '#3B82F6', white: '#FFFFFF', text: '#111827' },
  minDate,
  maxDate,
  disabled = false,
  onRangeChange,
}: ControlledDateRangePickerProps<T>) {
  // Controllers independentes para início e fim
  const {
    field: startField,
    fieldState: { error: startError },
  } = useController({ control, name: startName });

  const {
    field: endField,
    fieldState: { error: endError },
  } = useController({ control, name: endName });

  const startValue = coerceToDateOrNull(startField.value);
  const endValue = coerceToDateOrNull(endField.value);

  const handleDateChange = (date: Date, type: 'START_DATE' | 'END_DATE') => {
    if (disabled) return;

    if (type === 'START_DATE') {
      // define início e limpa fim
      startField.onChange(date);
      endField.onChange(null);
      onRangeChange?.(date, null);
    } else {
      // define fim
      endField.onChange(date);
      onRangeChange?.(startValue ?? null, date ?? null);
    }
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {!!label && (
        <CustomText style={[styles.label, labelStyle]}>{label}</CustomText>
      )}

      <CalendarPicker
        startFromMonday
        allowRangeSelection
        onDateChange={handleDateChange}
        selectedStartDate={startValue ?? undefined}
        selectedEndDate={endValue ?? undefined}
        minDate={minDate}
        maxDate={maxDate}
        months={months}
        weekdays={weekdays}
        previousTitle={previousTitle}
        nextTitle={nextTitle}
        width={width}
        // Estilos de seleção (alinhado ao seu exemplo)
        selectedDayColor={colors.primary}
        selectedDayTextColor={colors.white ?? '#FFFFFF'}
        selectedRangeStartStyle={{ backgroundColor: colors.primary }}
        selectedRangeEndStyle={{ backgroundColor: colors.primary }}
        selectedRangeStyle={{ backgroundColor: `${colors.primary}99` }}
        selectedRangeStartTextStyle={{ color: colors.white ?? '#FFFFFF' }}
        selectedRangeEndTextStyle={{ color: colors.white ?? '#FFFFFF' }}
        todayTextStyle={{ color: colors.white ?? '#FFFFFF' }}
        previousTitleStyle={navTitleStyle(colors)}
        nextTitleStyle={navTitleStyle(colors)}
        disabledDatesTextStyle={disabled ? { opacity: 0.4 } : undefined}
        enableDateChange={!disabled}
      />

      {/* Resumo das datas formatadas (pt-BR) */}
      {/* <View style={styles.summary}>
        <CustomText
          style={[styles.summaryText, { color: colors.text ?? '#111827' }]}
        >
          Início:{' '}
          {startValue
            ? format(startValue, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })
            : '---'}
        </CustomText>
        <CustomText
          style={[styles.summaryText, { color: colors.text ?? '#111827' }]}
        >
          Fim:{' '}
          {endValue
            ? format(endValue, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })
            : '---'}
        </CustomText>
      </View> */}

      {/* Erros do RHF (mostra um ou ambos) */}
      {startError?.message && <FormError errorMessage={startError.message} />}
      {endError?.message && <FormError errorMessage={endError.message} />}
    </View>
  );
}

/** Converte valor RHF (Date | string | number | null/undefined) para Date | null */
function coerceToDateOrNull(value: unknown): Date | null {
  if (!value) return null;
  if (value instanceof Date && !isNaN(value.getTime())) return value;
  // tenta converter string/number
  const d = new Date(value as any);
  return isNaN(d.getTime()) ? null : d;
}

function navTitleStyle(colors: { primary: string; white?: string }): TextStyle {
  return {
    backgroundColor: colors.primary,
    color: colors.white ?? '#FFFFFF',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    overflow: 'hidden',
    textAlign: 'center',
  };
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
    width: '100%',
  },
  label: {
    fontSize: fontSizes.large,
  },
  summary: {
    marginTop: 8,
    gap: 4,
  },
  summaryText: {
    fontSize: 14,
  },
});
