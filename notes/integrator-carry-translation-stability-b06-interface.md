# Integrator checkpoint — exact carry-translation stability and why the B06 AP route needs much stronger saturation

**Status: PROVED exact row identity + quantified interface no-go. Scalar eighth remains OPEN.**

The current edge-uniform signed route reaches the physical-pair critical line
[
ho,S_{G,H},GHll n^{4+o(1)}.
]
It is tempting to interpret a surviving near-critical block as saying that,
on many original A01 rows, the exact-level translation
[
D(c)-D(c')=pT
]
is almost a permutation and therefore produces long arithmetic
progressions of cubic chord scores, to which auxiliary B06 might apply.

There is an exact stability identity behind that idea.  It also shows the
precise strength of saturation needed.  The current critical-line
information is not strong enough by itself.

## 1. Carry multiplicities in one genuine A01 row

Fix a genuine first prime (p), one original score row (g), and use one
integer representative (ar g).  Write every physical chord in the row as
[
D(c)=P(x)-P(y)=ar g+p,m(c),
qquad m(c)inmathbf Z.
]

For one nonzero exact record level
[
t=pT,
]
define
[
a_m
=
#{cinmathcal R_g:m(c)=m}.
]
Then
[
N_g=sum_m a_m
]
and the exact same-row translation count is
[
oxed{
C_g(t)=sum_m a_m a_{m-T}.
}
	ag{1}
]

Let
[
D_g:=max_m a_m.
]
The binary cubic exact-score fibre theorem gives
[
D_g=M^{o(1)}
]
on the current polynomial-height root box.

## 2. Exact stability identity

Since translation by (T) preserves the full integer index set,
[
sum_m a_{m-T}^2=sum_m a_m^2.
]
Therefore
[
sum_m a_m^2-sum_m a_ma_{m-T}
=
rac12sum_m(a_m-a_{m-T})^2.
]

Also
[
D_gN_g-sum_m a_m^2
=
sum_m a_m(D_g-a_m).
]

Combining with (1),
[
oxed{
D_gN_g-C_g(t)
=
sum_m a_m(D_g-a_m)
+
rac12sum_m(a_m-a_{m-T})^2.
}
	ag{2}
]

Both terms on the right are nonnegative.

Thus the usual local bound
[
C_g(t)le D_gN_g
]
has an exact two-part defect:

1. **fibre saturation defect**
   [
   sum_m a_m(D_g-a_m);
   ]
2. **translation-gradient defect**
   [
   rac12sum_m(a_m-a_{m-T})^2.
   ]

No Fourier or asymptotic estimate is involved.

## 3. What genuine near-equality would force

Assume for some (0<arepsilon<1)
[
C_g(t)ge(1-arepsilon)D_gN_g.
	ag{3}
]
Then (2) gives
[
sum_m a_m(D_g-a_m)learepsilon D_gN_g,
	ag{4}
]
and
[
sum_m(a_m-a_{m-T})^2
le2arepsilon D_gN_g.
	ag{5}
]

In particular, for any (0<eta<1), the total chord mass on fibres with
[
a_mle(1-eta)D_g
]
is at most
[
oxed{
rac{arepsilon}{eta}N_g.
}
	ag{6}
]
Indeed on such an (m),
[
a_m(D_g-a_m)geeta D_ga_m.
]

So true near-equality forces almost all row mass onto nearly maximal exact
score fibres and makes their carry profile almost (T)-translation
invariant in discrete (L^2).

## 4. Long carry progressions require a power-small *relative deficit*

View the support
[
{m:a_m>0}
]
as a union of connected components in the graph
[
mlongleftrightarrow m+T.
]
Let (K_g(T)) be the number of such finite components.

At each component boundary the integer-valued sequence has a nonzero jump,
so
[
rac12sum_m(a_m-a_{m-T})^2
ge K_g(T).
]
Hence from (3),
[
oxed{
K_g(T)learepsilon D_gN_g.
}
	ag{7}
]

Also the number of occupied carry levels is at least
[
|operatorname{supp}a|
ge rac{N_g}{D_g}.
]
Therefore one component has at least
[
oxed{
rac{1}{arepsilon D_g^2}
}
	ag{8}
]
carry levels.

Since (D_g=M^{o(1)}), a polynomial-length carry progression follows if,
for some fixed (c>0),
[
arepsilonle n^{-c}.
]
Then (8) is
[
n^{c-o(1)}.
]

But an exponent-level statement such as
[
C_g(t)ge n^{-o(1)}D_gN_g
]
is completely different.  It allows
[
arepsilon=1-n^{-o(1)},
]
and (8) gives no polynomial progression at all.

## 5. The current critical-line theorem does not supply (3)

The matching-cover / shared-character-voltage route presently reaches
[
ho,S_{G,H},GHll n^{4+o(1)},
]
where the right-hand side is the ambient physical ordered-pair scale.

A surviving scalar fixed-power excess is therefore forced close to the
(n^4) **exponent**, but the ledger does not say that an individual row
translation count satisfies
[
C_g(t)=(1-o(1))D_gN_g,
]
much less the power-near-equality (3).

A block with only an (n^{-c}) fraction of all possible physical pairs can
still be exponent-near-critical after the other dyadic factors are included.
Such a block may consist of many short carry chains and is not ruled out by
(2).

Therefore it is currently invalid to route the whole critical-line residual
to B06 merely by saying that “near saturation gives long APs”.

## 6. B06's AP coordinate is also different

Auxiliary B06 fixes a physical root-gap divisor
[
qmid x-y
]
and studies arithmetic progressions in the normalized cubic chord score
[
d(x,y)=rac{P(x)-P(y)}q.
]

The A01 carry coordinate here is instead
[
m(c)=rac{P(x)-P(y)-ar g}{p}.
]

Even if a long (T)-progression in (m(c)) were obtained, it would only
give an AP in exact chord score with step (pT).  It does **not** fix a
common physical root-gap divisor (qmid x-y), which is required by the
B06 prime-power normal form.

Thus a second localization would still be necessary before applying B06.

## 7. Correct use of this checkpoint

The identity (2) is useful if a future inverse/stability theorem upgrades
the critical-line residual to a rowwise power-near-equality statement.  In
that event it gives a quantitative carry-AP carrier immediately.

At present, however, the B06 route has two missing bridges:

1. **density bridge:** obtain
   [
   C_g(t)ge(1-n^{-c})D_gN_g
   ]
   on substantial genuine row mass;
2. **root-gap bridge:** retain one common physical divisor/gap coordinate
   needed by B06 while extracting the long carry progression.

Without both bridges, B06's sharp prime-square high-valuation theorem cannot
be counted as a saving for the current scalar residual.

The canonical P0 targets therefore remain:
- the signed cross-row middle operator before positivity; or
- the dual-prime true integer-curl / broad-native-code projection gap.
