# C4 / ℓ=2: the genuine Ceva label graph is a PGL2 involution-class expander

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact (PGL_2) normal form and optimal (O(p)) nonprincipal label spectrum. This completely resolves the finite-field geometry of the six Cayley labels. The remaining difficulty is the exact-score / switch-weighted transfer into this expander.

Continue from
`c4-l2-critical-point-cayley-ceva.md` and
`c4-l2-cayley-ceva-triangle-operator.md`.

After the already-paid adjacent tangent-slope collision lanes, the three star
Cayley labels
[
(A,B,C)=(Z_{01},Z_{02},Z_{03})
]
are pairwise distinct, and the three companion labels
[
(X,Y,Z)=(Z_{12},Z_{13},Z_{23})
]
are pairwise distinct.

The genuine Ceva equation is
[
(X-B)(Y-A)(Z-C)
=
(X-A)(Y-C)(Z-B).
	ag{1}
]

The key observation is that ordered distinct triples of
(mathbf P^1(mathbf F_p)) are exactly (PGL_2(mathbf F_p)).
Under this identification, (1) is not a generic degree-three incidence
relation.  It is convolution by one left translate of the union of the two
involution classes.

Consequently the label-only Ceva graph has degree exactly (p^2) and every
nontrivial singular value is at most (p).

This is the exact Vinh-scale label theorem.

---

## 1. Ordered triples are (PGL_2)

Let
[
G=PGL_2(mathbf F_p),
qquad p>3.
]

Fix the reference ordered triple
[
	au_0=(0,1,-1).
	ag{2}
]

The action of (G) on (mathbf P^1(mathbf F_p)) is sharply
three-transitive on ordered triples of distinct points.  Hence
[
glongmapsto g	au_0
]
is a bijection between (G) and all ordered distinct triples.

Its cardinality is
[
|G|=p(p^2-1).
	ag{3}
]

The Ceva relation (1) is invariant under applying one common Möbius
transformation to all six labels, because every transformed difference
acquires the same determinant factor and the six one-point denominator
factors occur with equal multiplicity on the two sides.

Therefore if the star triple is (g	au_0) and the companion triple is
(h	au_0), the Ceva condition depends only on
[
k=g^{-1}h.
	ag{4}
]

---

## 2. Exact hyperplane equation for the relative projective map

Represent
[
k(z)=rac{az+b}{cz+d},
qquad
M_k=
egin{pmatrix}a&b\c&dend{pmatrix}.
]

For the reference star triple ((0,1,-1)),
[
X=k(0)=rac bd,
]
[
Y=k(1)=rac{a+b}{c+d},
]
[
Z=k(-1)=rac{b-a}{d-c}.
]

Substituting these into the cleared Ceva polynomial gives the exact identity
[
oxed{
E(0,1,-1;X,Y,Z)
=
-rac{det(M_k),(a+3b+c-d)}
       {d(c-d)(c+d)}.
}
	ag{5}
]

On (PGL_2), (det M_k
e0).  The projective cleared identity extends
across the displayed affine chart denominators.  Thus
[
oxed{
k	ext{ is Ceva}
iff
a+3b+c-d=0.
}
	ag{6}
]

Let
[
N=
egin{pmatrix}
1&1\
3&-1
end{pmatrix}.
]
Then
[
det N=-4
e0
]
and
[
operatorname{tr}(NM_k)=a+3b+c-d.
]

Therefore the relative Ceva set is
[
oxed{
mathcal K
=
N^{-1}mathcal C_0,
qquad
mathcal C_0=
{[M]in PGL_2(mathbf F_p):operatorname{tr}M=0}.
}
	ag{7}
]

---

## 3. Trace-zero projective matrices are exactly the two involution classes

For a trace-zero invertible (2	imes2) matrix,
[
M^2=-det(M)I.
]
Hence its projective class has order two.

Conversely every nontrivial involution in (PGL_2(mathbf F_p)) has a
trace-zero representative.

Thus
[
mathcal C_0
=
mathcal C_{m split}sqcup
mathcal C_{m ns},
	ag{8}
]
the split and nonsplit involution classes.

Their centralizers have sizes respectively
[
2(p-1),
qquad
2(p+1).
]
Therefore
[
|mathcal C_{m split}|
=
rac{p(p+1)}2,
qquad
|mathcal C_{m ns}|
=
rac{p(p-1)}2,
	ag{9}
]
and
[
oxed{
|mathcal C_0|=p^2.
}
	ag{10}
]

So every ordered distinct star label triple has exactly (p^2) ordered
distinct companion triples satisfying Ceva.

---

## 4. Fourier spectrum of the central involution union

Because (mathcal C_0) is a union of conjugacy classes,
[
T_0f(g)=sum_{cinmathcal C_0}f(gc)
]
is central convolution.

For an irreducible representation (ho) of dimension (d_ho),
Schur's lemma gives
[
widehat{1_{mathcal C_0}}(ho)
=
lambda_ho I,
qquad
lambda_ho
=
rac1{d_ho}
sum_{cinmathcal C_0}chi_ho(c).
	ag{11}
]

The standard character table of (PGL_2(p)), (p) odd, has degrees
[
1,quad p,quad p+1,quad p-1.
]
At the two involution classes:

- the principal-series characters of degree (p+1) have values
  (2(-1)^i) on the split class and (0) on the nonsplit class;
- the cuspidal characters of degree (p-1) have value (0) on the split
  class and (2(-1)^{j+1}) on the nonsplit class;
- the Steinberg characters have values of magnitude at most (1);
- the nontrivial one-dimensional sign character takes opposite signs on
  the two involution classes.

These values are the usual (PGL_2(q)) character table; in particular they
also show directly that no hidden half-dimensional representation occurs in
(PGL_2(p)).

Using (9):

### Principal series
[
|lambda_ho|
=
rac{2|mathcal C_{m split}|}{p+1}
=
p.
	ag{12}
]

### Cuspidal series
[
|lambda_ho|
=
rac{2|mathcal C_{m ns}|}{p-1}
=
p.
	ag{13}
]

### Steinberg / signed Steinberg
The numerator is at most (p^2) in absolute value and (d_ho=p), so
[
|lambda_ho|le p.
	ag{14}
]
(The ordinary Steinberg value cancellation is actually stronger.)

### Nontrivial sign character
The two class sizes differ by (p), and the signs are opposite, hence
[
|lambda_{m sgn}|=p.
	ag{15}
]

The trivial representation has
[
lambda_{f1}=|mathcal C_0|=p^2.
]

Therefore
[
oxed{
max_{ho
e{f1}}|lambda_ho|le p.
}
	ag{16}
]

---

## 5. The left translate has the same singular spectrum

The actual Ceva kernel is convolution by
[
1_{mathcal K},
qquad
mathcal K=N^{-1}mathcal C_0.
]

On every irreducible block,
[
widehat{1_{mathcal K}}(ho)
=
ho(N^{-1})
widehat{1_{mathcal C_0}}(ho).
]
The first factor is unitary after choosing a unitary model of (ho).

Hence left translation changes no singular value.

Thus the bipartite Ceva adjacency operator (mathcal A_{m Ceva}) on
ordered distinct triples has:

- degree (p^2);
- trivial singular value (p^2);
- every other singular value at most (p).

Equivalently, with
[
delta_p
=
rac{p^2}{|G|}
=
rac{p}{p^2-1},
]
one has the weighted mixing theorem
[
oxed{
left|
langle u,mathcal A_{m Ceva}vangle
-
delta_p
Bigl(sum_g u(g)Bigr)
overline{Bigl(sum_h v(h)Bigr)}
ight|
le
p|u|_2|v|_2.
}
	ag{17}
]

This is valid for arbitrary complex weights.

---

## 6. Exact score-Cayley hexagon form of a physical K4

Let
[
mathscr S
=
{(d_e,Z_e):e	ext{ an actual ordered root pair}},
	ag{18}
]
retaining physical multiplicity if desired.  Fixed ((d,Z)) has only
(O_P(1)) actual root-pair lifts on the regular chart.

Write the three star exact scores as
[
h,qquad h+r,qquad h+s.
]
Then the three companion scores are forced to be
[
r,qquad s,qquad s-r.
]

Thus every role-separated physical (K_4) is exactly a six-state pattern
[
oxed{
(h,A),quad
(h+r,B),quad
(h+s,C),quad
(r,X),quad
(s,Y),quad
(s-r,Z)
inmathscr S,
}
	ag{19}
]
together with the label incidence
[
(A,B,C)sim_{m Ceva}(X,Y,Z).
	ag{20}
]

This is the cleanest score/label normal form of the tangent-critical branch.

The support-level Singer obstruction can imitate the six score coordinates
in (19), but it does not carry the actual critical-point Cayley labels and
the (PGL_2) incidence (20).

---

## 7. What the spectral theorem does and does not close

Equation (17) completely solves the **label-only** finite-field incidence.

It does **not** by itself close (19), because the exact score relation is a
sparse edge mask, not merely a vertex subset of the label graph.

The map
[
(h,h+r,h+s)
longmapsto
(r,s,s-r)
	ag{21}
]
forgets the common base score (h).  Its fibres are the remaining
translation/startup direction.

Applying (17) separately at each fixed score triple loses the (p)-scale
spectral gain because every exact score row is already divisor-thin.
Conversely, dropping the exact score coordinates recreates the support-level
countermodels.

Therefore the remaining theorem is now sharply identified:

> **score-weighted Ceva transfer:** combine the (O(p)) centered spectrum
> (17) with the exact additive score hexagon (19), without summing out the
> common base (h), and retain the three positive switched-level weights.

The three switched levels are the natural extra data capable of controlling
the base-score fibre in (21).

So the finite-field projective geometry of genuine Ceva is no longer an
unknown.  The remaining loss is entirely in the characteristic-zero
score/switch coupling.

**Main scalar theorem remains OPEN.**
