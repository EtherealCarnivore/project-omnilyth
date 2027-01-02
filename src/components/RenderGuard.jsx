/*
 * RenderGuard.jsx — keeps a render error inside the tool it happened in,
 * for tools that show files made by other people.
 *
 * `onReset` should drop whatever was being shown (and its saved copy);
 * the tool is then mounted afresh. With `retryLabel` there is also a button
 * that mounts it afresh and drops nothing.
 */
import { Component } from 'react';

const BUTTON = 'min-h-11 px-3 py-1.5 rounded bg-zinc-800 border border-white/[0.08] text-zinc-200 hover:bg-zinc-700';

export default class RenderGuard extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div role="alert" className="p-8 space-y-3 text-sm text-zinc-300">
        <p>{this.props.message}</p>
        {this.props.retryLabel && (
          <button onClick={() => this.setState({ error: null })} className={`${BUTTON} mr-2`}>
            {this.props.retryLabel}
          </button>
        )}
        <button
          onClick={() => {
            this.props.onReset?.();
            this.setState({ error: null });
          }}
          className={BUTTON}
        >
          {this.props.resetLabel}
        </button>
      </div>
    );
  }
}
