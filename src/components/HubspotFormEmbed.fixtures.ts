/**
 * Static stand-ins for the markup HubSpot's v2 embed (js.hsforms.net)
 * renders, so the form skins can be reviewed in Storybook without loading a
 * live form (and without sending real submissions). Class names follow
 * HubSpot's output; copy is placeholder.
 */

const noSubmit = 'onsubmit="event.preventDefault()"'

const textField = (name: string, label: string, type = 'text') => `
  <div class="hs_${name} hs-${name} hs-fieldtype-text field hs-form-field">
    <label for="${name}-mock"><span>${label}</span><span class="hs-form-required">*</span></label>
    <div class="input">
      <input id="${name}-mock" class="hs-input" type="${type}" name="${name}" placeholder="${label}*" />
    </div>
  </div>`

const consent = (copy: string) => `
  <fieldset class="form-columns-1">
    <div class="legal-consent-container">
      <div class="hs-dependent-field">
        <div class="hs_consent hs-fieldtype-booleancheckbox field hs-form-field">
          <div class="input">
            <ul class="inputs-list">
              <li class="hs-form-booleancheckbox">
                <label class="hs-form-booleancheckbox-display">
                  <input class="hs-input" type="checkbox" name="consent" />
                  <span><p>${copy}</p></span>
                </label>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </fieldset>`

const submit = (label: string) => `
  <div class="hs_submit hs-submit">
    <div class="actions">
      <input type="submit" class="hs-button primary large" value="${label}" />
    </div>
  </div>`

/** Placeholder-led enquiry form, as used by the quote card. */
export const quoteFormMarkup = `
<form class="hs-form stacked" ${noSubmit}>
  <fieldset class="form-columns-2">
    ${textField('firstname', 'First name')}
    ${textField('lastname', 'Last name')}
  </fieldset>
  <fieldset class="form-columns-2">
    ${textField('email', 'Email', 'email')}
    ${textField('phone', 'Phone', 'tel')}
  </fieldset>
  <fieldset class="form-columns-1">
    <div class="hs_travel_month hs-fieldtype-select field hs-form-field">
      <label><span>Preferred travel month</span></label>
      <div class="input">
        <select class="hs-input" name="travel_month">
          <option value="">Preferred travel month</option>
          <option>March</option>
          <option>June</option>
          <option>September</option>
        </select>
      </div>
    </div>
  </fieldset>
  ${consent('I would like to receive travel inspiration and offers by email.')}
  ${submit('Request a quote')}
</form>`

/** Labelled contact form with a message textarea. */
export const contactFormMarkup = `
<form class="hs-form stacked" ${noSubmit}>
  <fieldset class="form-columns-1">${textField('firstname', 'First name')}</fieldset>
  <fieldset class="form-columns-1">${textField('email', 'Email', 'email')}</fieldset>
  <fieldset class="form-columns-1">
    <div class="hs_message hs-fieldtype-textarea field hs-form-field">
      <label for="message-mock"><span>Message</span></label>
      <div class="input">
        <textarea id="message-mock" class="hs-input" name="message" placeholder="How can we help with your next trip?"></textarea>
      </div>
    </div>
  </fieldset>
  ${submit('Submit')}
</form>`

/** Labelled form with a select, a radio group and a field error. */
export const labelledFormMarkup = `
<form class="hs-form stacked submit-attempted" ${noSubmit}>
  <fieldset class="form-columns-2">
    ${textField('company', 'Company name')}
    <div class="hs_website hs-fieldtype-text field hs-form-field">
      <label for="website-mock"><span>Website</span><span class="hs-form-required">*</span></label>
      <div class="input"><input id="website-mock" class="hs-input" type="text" name="website" /></div>
      <ul class="no-list hs-error-msgs inputs-list"><li><label class="hs-error-msg">Please enter a valid website.</label></li></ul>
    </div>
  </fieldset>
  <fieldset class="form-columns-1">
    <div class="hs_country hs-fieldtype-select field hs-form-field">
      <label><span>Country</span><span class="hs-form-required">*</span></label>
      <div class="input">
        <select class="hs-input is-placeholder" name="country">
          <option value="">Please select</option>
          <option>Canada</option>
          <option>United States</option>
        </select>
      </div>
    </div>
  </fieldset>
  <fieldset class="form-columns-1">
    <div class="hs_entry_type hs-fieldtype-radio field hs-form-field">
      <label><span>Entry type</span><span class="hs-form-required">*</span></label>
      <div class="input">
        <ul class="inputs-list multi-container">
          <li class="hs-form-radio"><label class="hs-form-radio-display"><input class="hs-input" type="radio" name="entry_type" value="single" checked /><span>Single entry</span></label></li>
          <li class="hs-form-radio"><label class="hs-form-radio-display"><input class="hs-input" type="radio" name="entry_type" value="multiple" /><span>Multiple entries</span></label></li>
        </ul>
      </div>
    </div>
  </fieldset>
  ${consent('I confirm the details above are accurate.')}
  ${submit('Continue to payment')}
</form>`

/** Single email field with an inline submit, as in the footer. */
export const newsletterFormMarkup = `
<form class="hs-form stacked" ${noSubmit}>
  <div class="hs_email hs-email hs-fieldtype-text field hs-form-field">
    <label id="label-email-mock" for="email-mock"><span>Email</span></label>
    <div class="input">
      <input id="email-mock" class="hs-input" type="email" name="email" placeholder="Enter your email" autocomplete="off" />
    </div>
  </div>
  ${submit('Sign up')}
</form>`
