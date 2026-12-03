# C02 correction — the Padé source score is a zero-mode, not a free Hilbert coordinate

**Issue:** #23  
**Branch:** `research/c02-projected-fiber-energy`  
**Status:** PROVED projection-order no-go for integrating the Padé pair-code. Scalar eighth remains OPEN.

Checkpoint
`c02-pade-pencil-bounded-pair-code.md`
proves that on the clustered-mark Padé-pencil branch the deterministic physical
pair code
[
Lambda(x,y)
=
igl(
S_+(x)mod q,,
R_{++}(x,y),,
R_{+-}(x,y)
igr)
]
has absolute bounded fibre and hence a Sidon-scale weighted square function.

The natural next question was whether the source exact upper pair score
[
S_+^{mathbf Z}(x)
]
can be retained for free because it is vertex-attached.

It cannot.

On the actual positive scalar source, after the exact scalar level
[
t=S_+(x)-S_-(x)
]
has been fixed, the original Fourier phase depends only on (t).  The two
pair-score phases
[
e(alpha S_+(x))
quad	ext{and}quad
e(-alpha S_-(x))
]
combine to
[
e(alpha t),
]
so all dependence on the absolute upper score disappears.

Thus keeping (S_+) as an orthogonal output coordinate would introduce a
new copy/direct-sum map.  Equivalently, a Fourier variable dual to (S_+)
would be auxiliary, and the physical scalar coefficient is exactly its
zero mode.

This is the same projection-order phenomenon as the earlier exact-(Delta
T) correction, now at the single-record Padé vertex.

Therefore the new bounded pair code is a valid deterministic conflict code
and square-function theorem, but it is **not yet an integrable scalar
saving**.

---

## 1. Exact fixed-level phase cancellation

For one ordered upper binary pair (U) with exact integer score
[
S_+(U)=T_{mathbf Z}(U),
]
and one lower pair (V) with
[
S_-(V)=T_{mathbf Z}(V),
]
the physical four-root record coefficient has the original real Fourier
factor
[
e!left(
alpha[S_+(U)-S_-(V)]
ight).
	ag{1}
]

On the fixed exact level
[
S_+(U)-S_-(V)=t,
	ag{2}
]
this is simply
[
oxed{
e(alpha t).
}
	ag{3}
]

In particular two fixed-(t) records (x,y) have
[
e(alpha t)overline{e(alpha t)}=1
	ag{4}
]
in the positive record-pair square.

The absolute upper pair scores
[
S_+^{mathbf Z}(x),qquad S_+^{mathbf Z}(y)
]
are invisible to the already-spent physical (alpha)-orthogonality.

---

## 2. Auxiliary score Fourier transform

If one defines artificially
[
F_t(eta)
=
sum_{x:,D(x)=t}
a_x
e!left(eta S_+^{mathbf Z}(x)ight),
	ag{5}
]
then Parseval gives
[
int_{mathbb T}|F_t(eta)|^2,deta
=
sum_S
left|
sum_{substack{x:D(x)=t\S_+(x)=S}}
a_x
ight|^2.
	ag{6}
]

This is a legitimate auxiliary square function.

But the physical fixed-level scalar coefficient is
[
oxed{
F_t(0)
=
sum_{x:D(x)=t}a_x.
}
	ag{7}
]

No original Fourier variable realizes the integral (6) after (t) has
already been fixed.

Hence a theorem controlling (6), including the exact-score refinement of the
Padé pair code, does not by itself control (7).

---

## 3. Vertex-attached does not mean orthogonal

The issue is not whether (S_+) is determined by the physical record.  It
is.

The issue is the norm of the synthesis map
[
igoplus_S mathcal H_S
longrightarrow
mathcal H,
qquad
(f_S)_Smapstosum_S f_S.
	ag{8}
]

If (K) exact score values each carry the same scalar coefficient
[
f_S=K^{-1/2},
]
then
[
sum_S|f_S|^2=1,
qquad
left|sum_Sf_Sight|^2=K.
	ag{9}
]

Thus deterministic vertex provenance alone does not make the score slices a
free Hilbert direct sum.

This is exactly the possible coherence the scalar source is exploiting.

---

## 4. Relation to the clustered Padé pair code

On a clustered pencil the new theorem gives
[
sum_lambda
left(
sum_{(x,y):Lambda(x,y)=lambda}
a_xa_y
ight)^2
ll
left(sum_xa_x^2ight)^2.
	ag{10}
]

But the positive scalar pair mass in one fixed-(t), fixed-(Kmod q)
cohort is
[
left(sum_x a_xight)^2
=
sum_{x,y}a_xa_y
=
sum_lambda
sum_{(x,y):Lambda(x,y)=lambda}
a_xa_y.
	ag{11}
]

Equation (10) is an (ell^2_lambda) theorem.
Equation (11) needs the (ell^1_lambda) synthesis.

Because the first coordinate (S_+) itself is already a zero-mode, the
bounded fibre of (Lambda) does not remove this norm mismatch.

For unit weights on (m) records, the pair-code theorem has total
square-function scale (O(m^2)), while the scalar pair mass is (m^2);
viewed as an (ell^1/ell^2) conversion over the near-injective pair-code
cells, the full support factor can still be sharp.

---

## 5. The alternative second prime must remain separate

The prime (q) in the resultant cohort satisfies
[
qmid K(x)-K(y),
qquad
q
mid t.
]

It is not the transposed second prime from the dual-CRT route, where
[
qmid h
]
for a genuine vertical record.

Therefore one may not use the q-native exact-level Fourier/character state of
the dual-CRT transpose to orthogonalize the Padé source-score coordinate.

The two second-prime mechanisms are alternative positive suppliers.

---

## 6. What remains useful from the pair-code theorem

The bounded pair code remains a strong structural input.

It proves that on the clustered Padé branch:

1. no fixed physical pair-code cell can carry a polynomial fraction of the
   record-pair mass unless the scalar synthesis has already coherently merged
   polynomially many cells;
2. any path/theta extraction may use
   [
   (S_+,R_{++},R_{+-})
   ]
   as a bounded-fibre conflict colour;
3. after a genuine signed/non-coboundary coordinate is found, the remaining
   Padé pair multiplicity is already paid.

So the arithmetic local problem is closed; the missing step is spectral /
proof-order placement.

---

## 7. Correct successor

Do not attempt to close the resultant-cohort branch by inserting a new
Fourier transform in (S_+), (R_{++}), or (R_{+-}).

The next valid routes are:

1. find an **already-retained signed phase** on the first-prime fixed-(t)
   record family whose value is nonseparable along the Padé pencil, and then
   use the bounded pair code after that phase is kept; or
2. use the pair code only as a conflict colour to extract a root/edge-private
   cycle/theta carrier, where an existing B04/B09 return coordinate is
   physically present before absolute values.

Absent such a coordinate, the direct-positive resultant branch stops at the
same zero-mode wall as the global dual-prime native-code route.

No global STATUS.md or HANDOFF.md edit is made.
