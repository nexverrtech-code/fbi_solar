import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { enquirySchema, customerTypes, type EnquiryValues } from '../../utils/validation';
import { enquiryOptions } from '../../data/products';
import { useEnquiry, formatMobile, type Channel } from '../../hooks/useEnquiry';
import { TextField, SelectField, TextAreaField, ConsentField, SendActions } from './Fields';

const empty: EnquiryValues = {
  name: '',
  mobile: '',
  email: '',
  location: '',
  product: '',
  customerType: '' as EnquiryValues['customerType'],
  message: '',
  consent: false,
};

/**
 * Frontend-only enquiry form. Values live only in memory while the page is open;
 * nothing is stored (no localStorage) or sent until the visitor presses Send in
 * WhatsApp or their email app.
 */
export function EnquiryForm({ defaultProduct = '', idPrefix = 'enquiry' }: { defaultProduct?: string; idPrefix?: string }) {
  const channel = useRef<Channel>('email');
  const { send, opened, reset } = useEnquiry();
  const {
    register,
    handleSubmit,
    setValue,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { ...empty, product: enquiryOptions.includes(defaultProduct) ? defaultProduct : '' },
    mode: 'onTouched',
  });

  useEffect(() => {
    if (defaultProduct && enquiryOptions.includes(defaultProduct)) setValue('product', defaultProduct);
  }, [defaultProduct, setValue]);

  const onSubmit = (v: EnquiryValues) => {
    send(channel.current, {
      subject: `Product Enquiry – ${v.product}`,
      heading: `I would like to enquire about: ${v.product}`,
      fields: [
        ['Name', v.name],
        ['Mobile', formatMobile(v.mobile)],
        ['Email', v.email],
        ['Location', v.location],
        ['Product / Service', v.product],
        ['Customer type', v.customerType],
      ],
      message: v.message,
    });
  };

  const onInvalid = (errs: Partial<Record<keyof EnquiryValues, unknown>>) => {
    const first = (Object.keys(empty) as (keyof EnquiryValues)[]).find((k) => errs[k]);
    if (first) setFocus(first);
  };

  return (
    <form
      noValidate
      aria-label="Enquiry form"
      onSubmit={handleSubmit(onSubmit, onInvalid)}
      onChange={() => opened && reset()}
      className="grid gap-5 sm:grid-cols-2"
      id={`${idPrefix}-form`}
    >
      <TextField label="Full name" autoComplete="name" error={errors.name} {...register('name')} />
      <TextField
        label="Mobile number"
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        placeholder="10-digit mobile number"
        error={errors.mobile}
        {...register('mobile')}
      />
      <TextField label="Email address" type="email" autoComplete="email" optional error={errors.email} {...register('email')} />
      <TextField label="City or location" autoComplete="address-level2" placeholder="e.g. Thindal, Erode" error={errors.location} {...register('location')} />
      <SelectField
        label="Interested product or service"
        placeholder="Choose one"
        options={enquiryOptions}
        error={errors.product}
        {...register('product')}
      />
      <SelectField label="Customer type" placeholder="Choose one" options={customerTypes} error={errors.customerType} {...register('customerType')} />
      <TextAreaField
        label="Message or requirements"
        wrapClass="sm:col-span-2"
        placeholder="Tell us about your building, usage or the problem you want solved."
        error={errors.message}
        {...register('message')}
      />
      <div className="sm:col-span-2">
        <ConsentField error={errors.consent} {...register('consent')} />
      </div>
      <div className="sm:col-span-2">
        <SendActions onChoose={(c) => (channel.current = c)} opened={opened} disabled={isSubmitting} />
      </div>
    </form>
  );
}
