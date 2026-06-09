export function groupBy(items, keySelector) {
  return items.reduce((groups, item) => {
    const key = keySelector(item);
    return { ...groups, [key]: [...(groups[key] || []), item] };
  }, {});
}

export function latestMessageWithSources(messages = []) {
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    if (messages[index].sources?.length) {
      return messages[index];
    }
  }

  return null;
}

export function createId(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}
