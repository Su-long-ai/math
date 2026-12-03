# Adversarial verifier — two large rooted books plus a genuine hollow corner need not have small transition norm

**Audited main:** support-general-private-necklace-rooted-book-trace.md and support-general-private-necklace-two-book-hollow-turns.md.  
**Status:** both structural reductions are correct. A cyclic Singer family gives an asymptotic countermodel to any attempt to derive the desired hollow-transition operator norm from only nonzero chord thinness, two rooted proper books, and one missing fourth corner.

The long private branch has one exact local object:
for
\[
H=P(a')-P(a),\qquad
G=P(b')-P(b),
\]
a center \(c\) is a two-book hollow turn when
\[
c\in\mathcal B(a',a)\cap\mathcal B(b',b),
\]
\[
c,\ c-H,\ c-G\in V,
\qquad
c-H-G\notin V.
\tag{1}
\]

This is the right physical interface. The warning below is that (1) is not automatically sparse.

---

## 1. Singer perfect-difference model

Let \(q\) be a prime power and let
\[
S\subset G:=\mathbf Z/v\mathbf Z,
\qquad
v=q^2+q+1,
\qquad
|S|=q+1=:n
\]
be a cyclic Singer difference set.

Every nonzero \(d\in G\) has exactly one ordered representation
\[
d=u-v,\qquad u,v\in S.
\tag{2}
\]

Thus the nonzero difference support is
\[
V=G\setminus\{0\},
\]
and its multiplicity is exactly one.

This is stronger than the repository's generic nonzero divisor-thinness.

---

## 2. A fixed rooted proper book is almost the whole difference group

Fix one ordered anchor pair
\[
(a',a)\in S^2,\qquad a'\ne a,
\]
and put
\[
H=a'-a.
\]

For any
\[
c\ne0,H,
\]
let
\[
c=u-v,\qquad c-H=u'-v'
\]
be the unique ordered Singer representations.

The mark \(c\) fails to be in the rooted **proper** book only if one of the six roots
\[
a',a,u,v,u',v'
\]
coincides.

There are only \(O(n)\) such bad marks.

Indeed:

1. if either witness pair meets \(a\) or \(a'\), there are \(O(n)\) possible differences;
2. if \(u=u'\) or \(v=v'\), uniqueness of the representation of \(H\) forces the remaining two witness roots to be the anchor pair, already counted;
3. if \(u=v'\), then for fixed \(u\)
   \[
   v+u'=2u-H.
   \]
   The difference-Sidon property implies a fixed sum has at most two ordered representations up to permutation, hence only \(O(1)\) choices per \(u\), for \(O(n)\) total;
4. the case \(v=u'\) is identical.

Therefore
\[
\boxed{
|\mathcal B(a',a)|
=
v-O(n)
=
n^2-O(n).
}
\tag{3}
\]

So a rooted proper book may be essentially maximal even while every nonzero raw difference has multiplicity one.

---

## 3. The hollow condition is also dense

Take two nonzero anchor differences \(H,G\).

Set
\[
\boxed{c=H+G.}
\tag{4}
\]

Whenever \(c\ne0\),
\[
c-H=G\ne0,
\qquad
c-G=H\ne0,
\]
while
\[
c-H-G=0\notin V.
\tag{5}
\]

Thus (4) automatically satisfies the exact represented/missing pattern:
\[
c,\ c-H,\ c-G\in V,
\qquad
c-H-G\notin V.
\]

It remains only to ask whether \(c\) belongs to both proper books.

For each fixed \(H\), equation (3) excludes only \(O(n)\) values of \(c\), and the map
\[
G\mapsto H+G
\]
is a bijection of the group.

Hence only \(O(n)\) choices of \(G\) fail
\[
c\in\mathcal B_H.
\]

Symmetrically, after summing over \(G\), only \(O(vn)\) ordered pairs \((H,G)\) fail the second book condition
\[
c\in\mathcal B_G.
\]

The pairs for which the two ordered anchor pairs share a root are also only
\[
O(vn).
\]

Since
\[
v\asymp n^2,
\]
there remain
\[
\boxed{
\Omega(v^2)
=
\Omega(n^4)
}
\tag{6}
\]
ordered pairs of **disjoint** anchor secants carrying a genuine two-book hollow center.

So the hollow-turn relation is macroscopically dense.

---

## 4. Why this kills the naive operator-norm inference

Suppose one forms an unweighted transition matrix whose states are rooted anchor pairs and whose entry is nonzero whenever a two-book hollow center exists.

The Singer model has
\[
\asymp n^2
\]
states and
\[
\asymp n^4
\]
valid transitions.

Its average degree is therefore
\[
\asymp n^2.
\]

A nonnegative matrix with this density has operator norm at least its average row sum on a large regularized submatrix, so there is no small-norm conclusion coming from the local hollow condition.

In particular, the desired long-necklace target
\[
\|\mathcal H_U\|
\ll
M^{o(1)}(U/n)^2
\]
cannot be deduced merely from:

- one-dimensional nonzero difference fibres;
- large rooted proper books;
- membership in two books;
- one missing double translate.

The missing corner can coexist with a maximally dense transition relation.

---

## 5. Explicit finite check

For
\[
S=\{0,1,3,8,12,18\}\subset\mathbf Z/31\mathbf Z
\]
one has a \((31,6,1)\) Singer difference set.

Every nonzero residue occurs exactly once as an ordered difference.

Using the literal six-distinct-root definition of the rooted proper book:

- individual book sizes range from \(0\) to \(4\) at this very small \(n=6\);
- nevertheless there are exactly \(72\) ordered pairs of anchor differences with
  \[
  c=H+G
  \]
  lying in both proper books and with the two anchor pairs disjoint;
- every one of those turns has
  \[
  c-H-G=0
  \]
  as the genuinely missing corner.

The small instance is only a regression. The asymptotic statement is (3)--(6).

---

## 6. What information is genuinely absent from the Singer model

The countermodel is cyclic, not a fixed cubic on positive integer roots. It does not preserve the full necklace transition recurrence around many consecutive turns.

A valid long-branch saving must therefore use at least one of:

### A. Consecutive-turn compatibility

The physical centers satisfy
\[
c_{i+1}=c_i-H_i+G_{i+1}.
\]
The Singer construction only shows that each local turn can be dense; it does not show that a long cyclic sequence of such turns is dense after all actual roots and witnesses are coupled.

### B. Integer/cubic realization

The physical secants are
\[
H=P(a')-P(a),
\qquad
G=P(b')-P(b)
\]
for one fixed cubic and bounded positive roots, with no cyclic wrap-around.

### C. Original scalar-weight cascade

The physical books satisfy
\[
B_{a',a}\le R_{P(a')-P(a)}.
\]
A useful theorem can exploit the simultaneous high cyclic products on both shores together with the scalar energy budget.

### D. Mixed witness moment word

The real witness roots also satisfy the degree-one/two modular word and exact cubic closure. The Singer model carries none of this root-level moment structure.

---

## 7. Verifier verdict

**SURVIVES**

- rooted-book trace encoding;
- target-scale book-light pruning;
- two-shore high cyclic-product residual;
- exact two-book hollow-turn description;
- deterministic center transport.

**FALSE SHORTCUT**

- infer a small hollow-transition operator norm from the local two-book + missing-corner condition and chord thinness alone.

**UPDATED LONG-BRANCH P0**

The operator-norm gain must come from **compatibility across consecutive physical turns**, actual cubic/integer secants, the two-shore scalar-weight cascade, or the mixed witness word. A one-turn hollow incidence theorem cannot supply the target norm.

No scalar-eighth closure is claimed.


---

## Addendum — scope correction after consecutive-turn transport

The dense Singer construction above is a countermodel only to a **one-turn**
hollow-incidence/operator estimate.

For a genuine consecutive private necklace define
\[
\eta_i=c_i-H_i-G_i.
\]
Then the exact transport gives
\[
H_{i+1}-G_i=\eta_i-\eta_{i+1}.
\]

In the Singer model the complement of \(V\) is only \(\{0\}\), so every
hollow turn has \(\eta_i=0\). Hence every concatenated turn would force
\[
G_i=H_{i+1}.
\]
Unique ordered difference representation then identifies the corresponding
two shore anchor pairs, violating endpoint privacy.

Therefore the Singer model does **not** refute a theorem that genuinely uses
consecutive-turn transport plus two-roster privacy. The separate
hole-derivative transport checkpoint records the exact surviving statement.

The valid no-go is narrower and still useful:
local two-book membership plus one missing corner alone cannot yield the
desired operator norm.
