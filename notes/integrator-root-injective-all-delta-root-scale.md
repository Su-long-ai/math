# Main integrator — root-injective extension of the all-delta full-frequency Gram bound

**Status: PROVED root-scale extension on globally p-root-injective physical supports. The unrestricted scalar eighth remains OPEN.**

The historical all-(delta) theorem
`notes/integrator-all-delta-full-frequency-union-degree.md`
proved
[
deg^pm_{m all-delta}ll_P n,
qquad
|K_{m all-delta}|_{2	o2}ll_P n^{-1},
]
but stated a guardrail restricting the conclusion to the old
(pasymp Masymp n^2) first-prime scale.

That guardrail had one and only one source: at root scale
(pasymp n), an arbitrary physical set in an interval of length
(Masymp n^2) can have (O(M/p)=O(n)) integer lifts of one root residue.

The bank-first theorem now places the actual excess-carrying long/short
carrier on a **globally p-root-injective** physical subset before the hard
dyad is chosen.

On such a support, the historical lifting loss disappears completely.
The all-(delta) proof therefore extends verbatim to root-scale (p).

---

## 1. Root-injective physical support

Let
[
A_psubset A
]
be a retained physical support such that the reduction map
[
xmapsto xmod p
]
is injective on (A_p).

The bank-first marked hard-dyad theorem supplies precisely such a support on
an excess-carrying root-scale first prime
[
pasymp n
]
while retaining the original reciprocal-row weights up to subpower loss.

All statements below are for physical states whose roots lie in (A_p).

---

## 2. Pair-score residue has only O(n) physical pairs at any prime scale

Use the historical notation
[
T(x,y)=P(x)+P(y).
]

Fix
[
T_0inmathbf F_p.
]

For each actual
[
xin A_p,
]
the congruence
[
P(y)equiv T_0-P(x)pmod p
]
is a cubic equation in (ymod p), hence has at most three residue roots.

Because (A_p) is root-injective modulo (p), each residue root gives at
most one actual (yin A_p).

Therefore
[
oxed{
#{(x,y)in A_p^2:T(x,y)=T_0mod p}
le 3|A_p|
le 3n.
}
	ag{1}
]

No relation between (p) and (M) is used.

This replaces equation (8) of the historical theorem.

---

## 3. Fixed pair-score and potential have absolute physical fibre

Let
[
phi(X)=3aX^2+2bX,
qquad
Phi(x,y)=phi(x)+phi(y)
]
for
[
P(X)=aX^3+bX^2+cX+d,
qquad
p>3, p
mid a.
]

The historical algebraic calculation proves, uniformly over every good
prime,
[
oxed{
#{(ar x,ar y)inmathbf F_p^2:
T(ar x,ar y)=T_0, 
Phi(ar x,ar y)=L_0
}
le 6.
}
	ag{2}
]

On a globally p-root-injective physical support, every residue pair has at
most one physical lift.

Hence
[
oxed{
#{(x,y)in A_p^2:
T(x,y)=T_0, 
Phi(x,y)=L_0
}
le 6.
}
	ag{3}
]

Again there is no (pasymp M) hypothesis.

---

## 4. All-delta forward degree remains O(n)

Fix one input conditional state (e) in the full-frequency C01 Gram.

After the legitimate shared
[
(gamma,r,s)
]
orthogonality, every output state across **all** row differences
(delta) and all Mellin scalings has alternate pairs
[
U_1, V_1
]
satisfying
[
T(U_1)=T(V_1)=C
	ag{4}
]
and
[
Phi(U_1)Phi(V_1)=K,
	ag{5}
]
where (C,K) depend only on the fixed input state.

### K nonzero

Choose (U_1).

By (1) there are (O_P(n)) physical choices.

Then
[
L:=Phi(U_1)
e0
]
and (5) fixes
[
Phi(V_1)=K/L.
]

Together with (T(V_1)=C), equation (3) leaves only (O_P(1)) choices for
(V_1).

Hence
[
oxed{
deg^+_{m all-delta}(e)ll_P n.
}
	ag{6}
]

### K=0

Equation (5) gives
[
Phi(U_1)=0
quad	ext{or}quad
Phi(V_1)=0.
]

Use (3) on the zero-potential pair and (1) on the other pair.  The same bound
(6) follows.

Thus the zero-potential branch creates no root-scale exception.

---

## 5. Reverse degree

The full-frequency Gram equations are symmetric after reversing input and
output.

Therefore
[
oxed{
deg^-_{m all-delta}ll_P n.
}
	ag{7}
]

Equations (6)--(7) hold for the union over

- all crossed row differences (delta);
- all legal dual-hyperbola Mellin scalings;
- all exact-carry/code subcases retained inside the full-frequency Gram.

Any deterministic B09/A02/endpoint restriction which is already a subkernel
only decreases these degrees.

---

## 6. Weighted Schur bound with the original row weights

The true C01 conditional-state atom has
[
omega_e=rac1{n^2N_g},
]
or on the bank-first masked implementation is majorized by the same original
positive row normalization.

In particular
[
omega_ele n^{-2}.
	ag{8}
]

Let
[
K_{m all-delta}(e,e')
=
1_{esim e'}u_{e,e'}sqrt{omega_eomega_{e'}},
qquad |u_{e,e'}|le1,
]
be any physical union kernel supported on the full-frequency relation.

Using (6)--(8),
[
sup_esum_{e'}|K(e,e')|
ll_P
ncdot n^{-2}
=
O_P(n^{-1}),
]
and the same column estimate follows from (7).

Therefore
[
oxed{
|K_{m all-delta}|_{2	o2}
ll_P n^{-1}.
}
	ag{9}
]

This is the same target-scale Schur gain as in the historical
(pasymp M) theorem.

---

## 7. Exact scope of the new extension

The old guardrail
[
	ext{“do not transplant the all-}delta	ext{ theorem to }pasymp n	ext{”}
]
is superseded **only on globally p-root-injective physical supports**.

For the raw unmasked root-scale set the old objection remains valid.

The bank-first theorem is what makes (9) legal on the actual
excess-carrying root-scale carrier:

[
R^{m inj}_{p,t}=M^{-o(1)}R_t.
]

Thus no separate density-retention localization is missing.

---

## 8. Consequences for the current frontier

### C01 / full-frequency aggregation

The cross-(delta) coherence obstruction is now paid at root scale whenever
the argument has legitimately entered the C01 full-frequency Gram on the
bank-first root-injective carrier.

No additional root-scale large sieve in (delta) is needed there.

### Padded / row-fan subkernels

Any rooted-row-fan or broad-shift kernel which is genuinely a subkernel of
this full-frequency relation inherits the (n^{-1}) Schur bound.

The historical restriction to the large first prime is removed on the
root-injective carrier.

### Literal centered B09

Equation (9) does **not** by itself close the current centered literal B09
P0.

The remaining issue is proof order:

> can the genuine centered one-character B09 contribution be inserted into
> the full-frequency ((gamma,r,s)) Gram before any positive collapse or
> transpose turns the multiplicative state into a vertex gauge?

If yes, the all-(delta) physical aggregation already has the required
(n^{-1}).

If not, the obstruction is now purely an operator/character-placement issue,
not a root-scale physical-degree or residue-lift problem.

---

## 9. Updated P0-C formulation

On the bank-first root-injective carrier, the current signed obstruction may
therefore be sharpened from

[
	ext{root-scale cross-row aggregation + character placement}
]

to

[
oxed{
	ext{centered literal B09 proof order / character placement only.}
}
	ag{10}
]

The physical all-row union degree and the original weighted Schur scale are
already target-safe.

**Main scalar eighth remains OPEN.**
