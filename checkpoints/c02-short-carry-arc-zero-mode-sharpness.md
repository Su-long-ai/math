# C02 checkpoint — short carry arcs can saturate exact-shift energy; only physical row-score geometry can break the zero mode

**Issue:** #23  
**Branch:** `research/c02-projected-fiber-energy`  
**Status:** PROVED sharp support-level no-go + physical interface reduction. Scalar eighth remains OPEN.

The latest native support theorem supplies, at one fixed
[
t=pK
e0,
]
many genuine private records inside many alternate score planes.  C02 had
split every broad plane into:

1. long carry chains in the integer graph
   [
   klongleftrightarrow k-K;
   ]
2. many disjoint short carry components.

It is tempting to hope that the second branch is automatically more
dispersed in the exact outer score shift and hence easier at the physical
(eta=0) synthesis.

That is false at the level of carry support.

There is a sharp model with **only isolated one-edge carry components** whose
exact-shift additive energy is still cubic:
[
oxed{E_{Delta T}asymp m^3.}
]
Meanwhile the zero auxiliary frequency coherently sums all (m^2) cross
pairs and has square (m^4).

Thus the missing factor between the exact-(Delta T) square function and
the physical (eta=0) coefficient can be saturated without any long carry
chain.

The consequence is precise:

> C02 must not try to close the zero mode using only carry-component length,
> root-private matching, or the number of broad score planes.

The extra saving has to use structure absent from the abstract carry graph:
the genuine cubic row-score potential curve, a retained signed/cofactor
phase, or coherent synthesis across original rows.

The new mainline all-score fixed-row-pair incidence theorem shows exactly
where this extra structure enters: for one original row pair, **all score
planes are already target-scale**.  Therefore any physical realization of
the sharp carry-support model which survives the scalar problem must use
coherent synthesis across many distinct original row pairs.

---

## 1. Isolated carry-edge model

Fix a nonzero integer
[
K=t/p.
]

In one score plane (C), choose the active carry edges
[
oxed{
e_j:quad 2jKlongrightarrow (2j-1)K,
qquad 1le jle m.
}
	ag{1}
]

The full carry graph has edges between integers differing by (K).  The
chosen edges (1) are pairwise in different active components: between
(e_j) and (e_{j+1}) the intermediate carry edge
[
(2j+1)Klongrightarrow 2jK
]
is absent.

Hence every active component has length exactly one.

This is the strongest possible short-arc regime.

Assign one formal private record to every active edge.  The record supports
may be taken mutually disjoint, so every endpoint/root-degree statement used
by the positive carry inverse is satisfied at support level.

No claim is made here that an arbitrary such formal support is realizable by
one fixed cubic polynomial.  The purpose is to identify what the already
proved *support* information can and cannot force.

---

## 2. Exact source scores form a long arithmetic progression anyway

Choose the standard representative of the score plane (Cmod p).

The source exact pair score of (e_j) is
[
S_j=C+p(2jK).
]

Since
[
pK=t,
]
[
oxed{
S_j=C+2jt.
}
	ag{2}
]

Thus the active source exact scores form an arithmetic progression of length
(m) and step (2t), even though the carry graph itself has no component
longer than one edge.

The target exact pair scores are
[
S_j-t=C+(2j-1)t,
]
another length-(m) progression interlacing the source progression.

Therefore:

[
oxed{
	ext{short carry components do not imply additive dispersion of exact scores.}
}
	ag{3}
]

---

## 3. Two planes have cubic exact-shift energy

Take a second score plane (D) with the same isolated-edge pattern:
[
S'_ell=D+2ell t,
qquad 1le ellle m.
]

For a cross-plane pair,
[
Delta T_{ell,j}
=
S'_ell-S_j
=
(D-C)+2(ell-j)t.
	ag{4}
]

For each integer
[
r=ell-j,qquad -(m-1)le rle m-1,
]
the multiplicity of the corresponding exact shift is
[
m-|r|.
]

Hence the exact-shift collision energy is
[
egin{aligned}
E_{m shift}
&=
sum_{Delta T}
r_{D-C}(Delta T)^2\
&=
m^2+2sum_{s=1}^{m-1}s^2\
&=
oxed{
rac{2m^3+m}{3}.
}
end{aligned}
	ag{5}
]

In particular,
[
oxed{
E_{m shift}asymp m^3.
}
	ag{6}
]

This is the maximal additive-energy scale for two (m)-point sets up to an
absolute constant.

So the exact-(Delta T) square function can be saturated by a family in
which **every carry component has length one**.

---

## 4. The beta=0 gap is also sharp

Give every cross pair unit coefficient.

The auxiliary exact-shift square function is (5):
[
sum_{Delta T}|N_{Delta T}|^2
asymp m^3.
]

But the physical zero auxiliary frequency is
[
mathcal H(0)
=
sum_{Delta T}N_{Delta T}
=
m^2.
]
Therefore
[
oxed{
|mathcal H(0)|^2=m^4.
}
	ag{7}
]

The ratio is
[
oxed{
rac{|mathcal H(0)|^2}
{sum_{Delta T}|N_{Delta T}|^2}
asymp m.
}
	ag{8}
]

This is exactly the Cauchy loss from summing (m) effective exact-shift
modes coherently.

Thus C02's exact-shift theorem cannot be upgraded at (eta=0) merely by
proving:

- all carry components are short;
- there are many disjoint carry arcs;
- the physical records are root-private;
- the score-plane labels are all distinct.

All four properties are compatible with the sharp loss (8).

---

## 5. Replication across polynomially many score planes

The construction may be repeated in any family of distinct residue planes
[
C_1,ldots,C_L.
]

In every plane use the same carry pattern (1), with separate formal private
record supports.

For every ordered pair of planes ((C_a,C_b)), the cross-plane exact-shift
energy is again
[
rac{2m^3+m}{3},
]
with the residue offset (C_b-C_a) merely translating the exact-shift set.

Hence even **many root-private broad planes** do not improve the support-level
energy exponent.

This directly matches the newest scalar supplier: private twin fans across
many genuine ((p,t,C)) cells rule out endpoint recycling, but by themselves
they do not rule out an AP-aligned exact-score coherence.

---

## 6. Why the long-chain/short-arc dichotomy is still useful

The conclusion is not that the carry decomposition was useless.

It has separated the genuine arithmetic mechanisms:

### Long-chain branch

A single plane contains an actually occupied exact-score progression with
step (t).  Any contradiction here must use arithmetic of sums of two
physical cubic values on a long progression.

### Short-arc branch

Component length carries no further saving.  A successful argument must use
a **cross-component label** which the abstract model does not see.

The new mainline row-score incidence theorem supplies exactly such a label:
the physical potential point
[
(A,B)
]
on the bounded-degree curve attached to an original row-score cell.

---

## 7. Physical fixed-row-pair theorem kills the abstract extremizer locally

Main now proves the following for one genuine exact nonzero level (t).

Fix original score rows
[
g,h,
qquad
N_gasymp G,quad N_hasymp H.
]

After summing **all alternate score planes** with one score shift (	au),
the nonzero product-difference multiplicity satisfies
[
oxed{
I_{g,h}^{(t)}(	au,c)
ll
M^{o(1)}min(G,H).
}
	ag{9}
]

Moreover
[
oxed{
sum_{	au,c
e0}
I_{g,h}^{(t)}(	au,c)^2
ll
M^{o(1)}GHmin(G,H).
}
	ag{10}
]

With the original scalar coefficients this is
[
oxed{
sum_{	au,c
e0}
|mathcal N_{	au,c}^{g,h}|^2
ll
M^{o(1)}
rac{n^{-8}}{max(G,H)}.
}
	ag{11}
]

The proof uses the fact that one fixed row-score physical family is a
bounded-degree potential curve and contains no rectangular-hyperbola
component.

Therefore the sharp isolated-carry model from Sections 1--5 cannot be the
whole physical story inside one fixed original row pair once the genuine
product-potential geometry is retained.

---

## 8. Exact updated frontier

Combining the support no-go with (11):

[
oxed{
egin{array}{c}
	ext{carry length / root privacy / plane count alone}\
	extbf{cannot} 	ext{ control }eta=0;\[2mm]
	ext{one fixed original row pair + physical row-score geometry}\
	extbf{is already target-scale.}
end{array}
}
	ag{12}
]

Hence a surviving short-arc counterexample must exploit
[
oxed{
	ext{coherent synthesis across many distinct original row pairs.}
}
	ag{13}
]

This is a sharper conclusion than the previous broad-plane inverse.

The C02-local positive concentration problem is finished at the level of:

- exact carry support;
- root-private fan extraction;
- exact-score shift resolution;
- one original row pair, even after summing all score planes.

The remaining zero-mode mechanism is a **cross-row signed/difference-state
placement problem**, not another carry-component incidence problem.

---

## 9. Successor

Do not spend another pass trying to prove that many short carry arcs must
coalesce into long paths; (1)--(8) show that even total failure of
coalescence can be an additive-energy extremizer.

The highest-value successor is to keep the true original row/cofactor or
three-code difference phase **before** cross-row synthesis and prove one of:

1. a Hilbert-valued synthesis theorem combining the fixed-row-pair bound
   (11) across distinct ((g,h));
2. an inverse theorem showing that saturation of that synthesis forces the
   already-identified fixed-center / low-doubling three-code carrier;
3. a physical obstruction showing that the AP-aligned short-arc support
   cannot coexist with the native cubic row-score/cofactor labels across the
   required prime bank.

Any of these uses information absent from the sharp carry model and can
therefore supply a genuinely new power saving.

No global STATUS.md or HANDOFF.md edit is made.
