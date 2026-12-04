# Adversarial verifier — induced-domino six-direction rectangles need the same zero-score trim

**Audited main:** `d11179b1a7668756d741a5e1ba93647ae1bfad1a`,
`notes/support-general-private-necklace-induced-domino-hard-hard.md` (the integrated induced-domino six-direction hard-hard reduction).

**Status:** scope correction only. The six-direction long-necklace reduction survives after replacing the untrimmed hard-hard kernel by the hollow/nonzero-score trimmed kernel. The displayed use of a global (|r|_infty=M^{o(1)}) is false for the original scalar multiplicity because (r(0)=n).

## 1. The long physical scores are already nonzero

For a genuine endpoint-private witness chain with score stream
[
d, d+A, d+A+B, d+A+B+C,
]
every displayed witness chord is a nonzero physical cubic difference.

For a good parallel partner at displacement (Delta), the four translated scores
[
d+Delta, d+Delta+A, d+Delta+A+B, d+Delta+A+B+C
]
are likewise nonzero.

Therefore, for every interval direction
[
D=p'-p,qquad p,p'in{0,A,A+B,A+B+C},
]
the actual pair contribution uses only
[
q, q+D, q+Delta, q+D+Delta
e0.
]

## 2. Correct rectangle kernel

Define
[
mathcal R^circ(D,Delta)
=
sum_q
r(q)r(q+D)r(q+Delta)r(q+D+Delta)
prod_{etain{0,D,Delta,D+Delta}}1_{{q+eta
e0}}.
]

Then the induced-domino projection satisfies, for every one of the six directions,
[
oxed{
Pi(Delta)
le
M^{o(1)}mathcal R^circ(D,Delta).
}
]

The full four-represented/two-hole kernel is already supported in this trimmed sector.

## 3. Near-Sidon bound is now legal

On nonzero exact cubic differences,
[
r(s)le L=M^{o(1)}.
]

Hence
[
mathcal R^circ(D,Delta)
le
L^2
sum_q
r(q)r(q+Delta)
1_{{q,q+Delta
e0}}
le
M^{o(1)}R_Delta.
]

Likewise
[
mathcal R^circ(D,Delta)
le
M^{o(1)}R_D.
]

Therefore the important conclusion survives:
[
oxed{
R_Deltage M^{-o(1)}Pi(Delta)
}
]
whenever (Pi(Delta)) is the actual good-pair multiplicity, and all six directions remain simultaneously hard on a rich pair-displacement fibre.

## 4. What must be withdrawn

The untrimmed kernel
[
mathcal R(D,Delta)
=
sum_qr(q)r(q+D)r(q+Delta)r(q+D+Delta)
]
does **not** obey the claimed pointwise (M^{o(1)}R_Delta) bound in general, because the (q=0,-D,-Delta,-D-Delta) diagonal spikes can have size (n).

This is the same issue recorded in
`adversarial-verifier-hard-hard-zero-score-trim.md`.

## 5. Verdict

**SURVIVES after trim**

- four true holes;
- six simultaneous interval directions;
- the exact induced-domino autocorrelation;
- rich (Delta) implies original high (R_Delta);
- the score-only Singer model remains excluded by the holes.

**SCOPE CORRECTION**

All uses of the near-Sidon pointwise bound must occur on (mathcal R^circ), not on the full scalar rectangle kernel.
