# AGENT_LOG — upstream Type-II B1×B1

CLAIM
- Target: `L-goldbach-frontier-type2-b1-b1`.
- Desired bound: `Jdeep(tau1,tau1)=o(n)` for even targets.

IMPACT
- This is the upstream catalogue's most tractable unsolved Type-II matrix cell.
- The verified matrix bridge uses this cell together with the sibling cells to reach the deep-minor endpoint.

PAID INTERFACES
- exact B1 bilinear expansion;
- exact B1×B1 phase quadruple expansion with frequency `a*r+b*s-n`;
- B1 support threshold;
- wide-arc measurability;
- sibling B1×B4, B2×B4, B3×B4, B4×B4 estimates;
- full Type-II matrix bridge.

REUSE FROM THIS REPOSITORY
- signed/nonprincipal character gauges;
- CRT/prime-power row decompositions;
- projection-order audits;
- spectral/dispersion estimates before absolute values.

OBSTRUCTION TO AVOID
- generic deep fourth-moment square-root-cancellation is not a safe black box; upstream has explicit fourth-moment obstruction/refutation tasks.
- do not discard the signed Möbius divisor coefficients before extracting cancellation.

NEXT
1. isolate the exact norm kernel after the verified `a,b,r,s` expansion;
2. dyadically localize `a,ble n^(1/4)` without changing the frozen wide arcs;
3. test a signed L2/L4 dispersion bound against the already-verified mixed B1×B4 envelope;
4. if this fails, record the first exact exponent deficit rather than starting a new decomposition.
