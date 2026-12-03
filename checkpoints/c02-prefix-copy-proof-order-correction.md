# C02 correction — joint-holonomy prefix copy norm is post-orthogonality, not a pre-transform factor

Issue: #23
Branch: research/c02-projected-fiber-energy
Status: TYPING CORRECTION to c02-joint-holonomy-prefix-synthesis-norm.md.

The operator identity

||S||^2 = max_e L_hol(e)
<= M^{o(1)} beta^2 mu^2

is correct.

However L_hol(e) is defined only after imposing BOTH genuine selectors

H_zeta=0,
H_nu=1.

Therefore S is a replication operator inside the already-expanded joint-holonomy trace kernel.

It is NOT an independent input-side copy map which may be composed once more with the C05 voltage/character transform.

Doing so would use the same additive/multiplicative orthogonality twice.

## 1. What remains valid

For the physical four-edge trace after character/Fourier orthogonality, choose one closing-edge role.

The incidence from selected word occurrences to physical closing edges has

SS* = diag(L_hol(e)),

hence

||S|| <= M^{o(1)} beta mu.

This proves:

boxed:
after the genuine selectors have already been imposed,
prefix/closing-edge replication has no hidden combinatorial power loss beyond beta*mu.

It is a valid post-orthogonality trace-kernel bound.

## 2. What is NOT valid

One may not argue

prefix occurrences --S--> closing edges --C05 transform--> frequencies

and multiply

(beta mu) * p^{-1/2}

if the proof of the beta*mu bound itself used H_zeta=0 and H_nu=1.

That would stack the same projector/character selection twice, exactly the normalization error ruled out by C08.

So no new p^{-1/2} follows from the copy norm.

## 3. Safe uses

The copy norm may be used in either of these equivalent ways:

1. after expanding the genuine character/Fourier fourth trace, to control how many selected trace words collapse to the same physical closing edge;

2. inside a TT* or Schatten kernel whose entries are already the joint-holonomy support indicators.

It may NOT be used to improve the norm of the transform which created those support indicators.

## 4. Consequence

The previous structural conclusion survives:

- row replication is paid on the true voltage+phase cell;
- target-row replication is paid;
- fixed joint-holonomy closing multiplicity is subpower;
- fixed-edge prefix books are bounded inside the selected trace.

But the global exponent remains the C08 joint-collision barrier. The copy norm does not supply an additional projector saving.

The next valid routes remain:
- aggregate cross-center arithmetic / simultaneous two-port pencil;
- active B/J concentration structure;
- or a higher-order physical invariant already present before orthogonality.

No global STATUS/HANDOFF edit is made.
