function describedBy(id, item, error) {
  return (
    [item.hint && `${id}-hint`, error && `${id}-error`]
      .filter(Boolean)
      .join(" ") || undefined
  );
}

function Required({ show }) {
  if (!show) return null;
  return (
    <>
      <span aria-hidden="true" className="ml-1 text-rose-300">
        *
      </span>
      <span className="sr-only"> (bắt buộc)</span>
    </>
  );
}

function Extras({ id, item, error }) {
  return (
    <>
      {item.hint && (
        <p id={`${id}-hint`} className="mt-2 text-sm leading-6 text-slate-400">
          {item.hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-rose-300">
          {error}
        </p>
      )}
    </>
  );
}

export default function Fields({ fields, values, errors, onChange }) {
  return fields.map((item) => {
    const id = `community-${item.name}`;
    const error = errors[item.name];

    const shared = {
      id,
      name: item.name,
      required: item.required,
      "aria-invalid": Boolean(error),
      "aria-describedby": describedBy(id, item, error),
    };

    if (item.type === "multi") {
      const selected = values[item.name] ?? [];
      return (
        <fieldset
          key={item.name}
          aria-describedby={describedBy(id, item, error)}
          className="min-w-0"
        >
          <legend className="field-label">
            {item.label}
            <Required show={item.required} />
          </legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {item.options.map((choice, index) => (
              <label key={choice.value} className="choice">
                <input
                  type="checkbox"
                  name={item.name}
                  id={index === 0 ? id : undefined}
                  value={choice.value}
                  checked={selected.includes(choice.value)}
                  onChange={(event) =>
                    onChange(
                      item.name,
                      event.target.checked
                        ? [...selected, choice.value]
                        : selected.filter((value) => value !== choice.value),
                    )
                  }
                />
                {choice.label}
              </label>
            ))}
          </div>
          <Extras id={id} item={item} error={error} />
        </fieldset>
      );
    }

    if (item.type === "checkbox") {
      return (
        <div key={item.name}>
          <label className="choice">
            <input
              {...shared}
              type="checkbox"
              checked={values[item.name] === true}
              onChange={(event) => onChange(item.name, event.target.checked)}
            />
            <span>
              {item.label}
              <Required show={item.required} />
            </span>
          </label>
          <Extras id={id} item={item} error={error} />
        </div>
      );
    }

    return (
      <div key={item.name}>
        <label htmlFor={id} className="field-label">
          {item.label}
          <Required show={item.required} />
        </label>

        {item.type === "select" ? (
          <select
            {...shared}
            value={values[item.name] ?? ""}
            onChange={(event) => onChange(item.name, event.target.value)}
            className="field-input"
          >
            <option value="">Chọn một lựa chọn</option>

            {item.options.map((choice) => (
              <option key={choice.value} value={choice.value}>
                {choice.label}
              </option>
            ))}
          </select>
        ) : item.type === "textarea" ? (
          <textarea
            {...shared}
            rows={4}
            maxLength={item.maxLength}
            value={values[item.name] ?? ""}
            onChange={(event) => onChange(item.name, event.target.value)}
            className="field-input resize-y"
          />
        ) : (
          <input
            {...shared}
            type={item.type}
            maxLength={item.maxLength}
            value={values[item.name] ?? ""}
            onChange={(event) => onChange(item.name, event.target.value)}
            className="field-input"
          />
        )}

        <Extras id={id} item={item} error={error} />
      </div>
    );
  });
}
