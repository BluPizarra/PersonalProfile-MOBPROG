import { useEffect, useRef } from 'react';

const withLogger = (WrappedComponent, sectionName) => {
  const resolvedName =
    sectionName ||
    WrappedComponent.displayName ||
    WrappedComponent.name ||
    'Component';

  function LoggedSection(props) {
    const mountTimestampRef = useRef(0);

    useEffect(() => {
      mountTimestampRef.current = performance.now();
      console.info(
        `[Portfolio Telemetry] Viewed section: ${resolvedName} (${new Date().toLocaleTimeString()})`
      );

      return () => {
        const durationMs = Math.round(
          performance.now() - mountTimestampRef.current
        );
        console.info(
          `[Portfolio Telemetry] Left section: ${resolvedName} (${durationMs}ms active)`
        );
      };
    }, []);

    return <WrappedComponent {...props} />;
  }

  LoggedSection.displayName = `withLogger(${resolvedName})`;

  return LoggedSection;
};

export default withLogger;
