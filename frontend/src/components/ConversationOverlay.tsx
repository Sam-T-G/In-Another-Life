import { ConversationOption, ConversationStage, PersonaAgent } from '../agents/personaFactory';

type ConversationMessage = {
  speaker: 'npc' | 'player';
  text: string;
};

type ConversationOverlayProps = {
  conversation: {
    agent: PersonaAgent;
    stages: ConversationStage[];
    currentStage: number;
    messages: ConversationMessage[];
  };
  onSelectOption: (option: ConversationOption) => void;
  onClose: () => void;
};

const ConversationOverlay = ({ conversation, onSelectOption, onClose }: ConversationOverlayProps) => {
  const { agent, stages, currentStage, messages } = conversation;
  const activeStage = stages[currentStage];
  const hasResponseOptions = Boolean(activeStage && activeStage.playerResponses.length > 0);

  return (
    <div className="conversation-overlay" role="dialog" aria-modal="true" aria-label={`${agent.displayName} conversation`}>
      <div className="conversation-card">
        <header className="conversation-header">
          <div>
            <p className="conversation-label">Encountered NPC</p>
            <h2>{agent.displayName}</h2>
            <p className="conversation-subtitle">{agent.archetype}</p>
          </div>
          <button type="button" className="conversation-close" onClick={onClose} aria-label="Close conversation">
            ×
          </button>
        </header>
        <section className="conversation-body">
          <div className="conversation-messages">
            {messages.map((message, index) => (
              <div key={`${message.speaker}-${index}`} className={`message message-${message.speaker}`}>
                <span className="message-speaker">{message.speaker === 'npc' ? agent.displayName : 'You'}</span>
                <p>{message.text}</p>
              </div>
            ))}
          </div>
          <div className="conversation-actions">
            {hasResponseOptions ? (
              <ul className="response-options">
                {activeStage?.playerResponses.map((option) => (
                  <li key={option.id}>
                    <button type="button" onClick={() => onSelectOption(option)}>
                      <span className="option-text">{option.text}</span>
                      <span className="option-impact">{option.memoryImpact}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <button type="button" className="end-conversation" onClick={onClose}>
                Wrap conversation
              </button>
            )}
          </div>
        </section>
        <aside className="conversation-sidebar">
          <section>
            <h3>Identity Profile</h3>
            <p>{agent.memoryBlocks.identityProfile.originStory}</p>
            <div className="identity-meta">
              <span>Temperament: {agent.memoryBlocks.identityProfile.defaultTemperament}</span>
              <span>Speech: {agent.memoryBlocks.identityProfile.speechRegister}</span>
            </div>
            <ul className="value-tags">
              {agent.memoryBlocks.identityProfile.coreValues.map((value) => (
                <li key={value}>{value}</li>
              ))}
            </ul>
          </section>
          <section>
            <h3>Trait Ledger</h3>
            <ul className="trait-ledger">
              {agent.memoryBlocks.traitLedger.map((entry) => (
                <li key={entry.statName}>
                  <div>
                    <span className="trait-name">{entry.statName.replace('_', ' ')}</span>
                    <span className="trait-momentum">{entry.momentum}</span>
                  </div>
                  <div className="trait-values">
                    <span>{entry.currentValue}</span>
                    <span className="trait-divider">/</span>
                    <span>{entry.maxValue}</span>
                  </div>
                  <p className="trait-last-updated">Last nudged by {entry.lastUpdatedBy}</p>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h3>Affinity Matrix</h3>
            <dl className="affinity-matrix">
              <div>
                <dt>Trust</dt>
                <dd>{agent.memoryBlocks.affinityMatrix.trust}</dd>
              </div>
              <div>
                <dt>Comfort</dt>
                <dd>{agent.memoryBlocks.affinityMatrix.comfort}</dd>
              </div>
              <div>
                <dt>Chemistry</dt>
                <dd>{agent.memoryBlocks.affinityMatrix.chemistry}</dd>
              </div>
              <div>
                <dt>Resentment</dt>
                <dd>{agent.memoryBlocks.affinityMatrix.resentment}</dd>
              </div>
              <div>
                <dt>Decay rate</dt>
                <dd>{agent.memoryBlocks.affinityMatrix.decayRate}</dd>
              </div>
            </dl>
          </section>
          <section>
            <h3>Event Capsules</h3>
            <ul className="event-capsules">
              {agent.memoryBlocks.eventCapsules.map((event) => (
                <li key={event.eventId}>
                  <p className="event-summary">{event.summary}</p>
                  <p className="event-meta">
                    <span>{new Date(event.timestamp).toLocaleString()}</span>
                    <span className="event-tone">{event.emotionalTone}</span>
                  </p>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h3>Life Theme Synopsis</h3>
            <p className="life-arc">{agent.memoryBlocks.lifeThemeSynopsis.currentArc}</p>
            <div className="life-details">
              <div>
                <h4>Conflicts</h4>
                <ul>
                  {agent.memoryBlocks.lifeThemeSynopsis.conflicts.map((conflict) => (
                    <li key={conflict}>{conflict}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Aspirations</h4>
                <ul>
                  {agent.memoryBlocks.lifeThemeSynopsis.aspirations.map((aspiration) => (
                    <li key={aspiration}>{aspiration}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="life-forecast">Forecast: {agent.memoryBlocks.lifeThemeSynopsis.forecast}</p>
          </section>
        </aside>
      </div>
    </div>
  );
};

export type { ConversationMessage };
export default ConversationOverlay;
