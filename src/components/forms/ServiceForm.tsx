import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { serviceSchema, type ServiceValues } from '../../utils/validation';
import { serviceOptions } from '../../data/services';
import { useEnquiry, formatMobile, type Channel } from '../../hooks/useEnquiry';
import { TextField, SelectField, TextAreaField, ConsentField, SendActions } from './Fields';

const empty: ServiceValues = {
  name: '',
  mobile: '',
  email: '',
  location: '',
  service: '',
  productDetails: '',
  message: '',
  consent: false,
};

/** Service request form. Uses the same WhatsApp / email hand-off as the enquiry form. */
export function ServiceForm() {
  const channel = useRef<Channel>('email');
  const { send, opened, reset } = useEnquiry();
  const {
    register,
    handleSubmit,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<ServiceValues>({ resolver: zodResolver(serviceSchema), defaultValues: empty, mode: 'onTouched' });

  const onSubmit = (v: ServiceValues) => {
    send(channel.current, {
      subject: `Service Request – ${v.service}`,
      heading: `Service request: ${v.service}`,
      fields: [
        ['Name', v.name],
        ['Mobile', formatMobile(v.mobile)],
        ['Email', v.email],
        ['Location', v.location],
        ['Service needed', v.service],
        ['Product / brand / model', v.productDetails],
      ],
      message: v.message,
    });
  };

  const onInvalid = (errs: Partial<Record<keyof ServiceValues, unknown>>) => {
    const first = (Object.keys(empty) as (keyof ServiceValues)[]).find((k) => errs[k]);
    if (first) setFocus(first);
  };

  return (
    <form
      noValidate
      aria-label="Service request form"
      onSubmit={handleSubmit(onSubmit, onInvalid)}
      onChange={() => opened && reset()}
      className="grid gap-5 sm:grid-cols-2"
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
      <SelectField label="Service needed" placeholder="Choose a service" options={serviceOptions} error={errors.service} {...register('service')} />
      <TextField
        label="Product, brand or model"
        optional
        placeholder="e.g. 5-stage RO purifier, solar water heater"
        error={errors.productDetails}
        {...register('productDetails')}
      />
      <TextAreaField
        label="Describe the problem or requirement"
        wrapClass="sm:col-span-2"
        placeholder="What is happening, since when, and any details that will help us plan the visit."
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
