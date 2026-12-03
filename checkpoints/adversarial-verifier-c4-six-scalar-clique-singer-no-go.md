# Adversarial verifier — six-scalar clique alone does not close private \(C_4\): a cyclic Singer countermodel

**Audited main:** the three-level/four-star reduction and the six-scalar clique checkpoint on the private \(C_4\) branch.  
**Status:** the exact identities survive. Chord thinness plus the six high scalar differences are insufficient as an abstract combinatorial package; the remaining gain must use the integer/cubic realization or compatibility with the six rooted proper books.

The current positive \(C_4\) reduction is strong:

- on a minimal bad switch-closed dyad, the same hollow lift has three positive levels
  \[
  R_{t_0}\asymp U,\qquad R_{t_1},R_{t_2}\ge U;
  \]
- every selected physical edge has a rooted proper book of size
  \[
  \gg U/\sqrt n;
  \]
- for fixed \((t_0,t_1,t_2)\), the hollow fibre is \(M^{o(1)}n^2\);
- more sharply,
  \[
  N_{\rm hollow}(t_0,t_1,t_2)
  \le
  M^{o(1)}
  \min_{0\le i<j\le3}R_{u_i-u_j},
  \qquad
  (u_0,u_1,u_2,u_3)=(0,t_0,t_1,t_2).
  \tag{1}
  \]

Thus a heavy three-level fibre forces all six scalar differences of the scalar tetrahedron to lie in the high-\(R\) set.

The point of this checkpoint is that (1), even together with the strongest possible nonzero chord thinness, is not by itself a closing mechanism.

---

## 1. Cyclic Singer model

For every prime power \(q\), there is a cyclic Singer difference set
\[
S\subset G:=\mathbf Z/v\mathbf Z,
\qquad
v=q^2+q+1,
\qquad
|S|=q+1=:n,
\]
with the property that every nonzero group element has exactly one ordered representation
\[
d=s-s',
\qquad
s,s'\in S.
\tag{2}
\]

Define
\[
r(d)
=
\#\{(s,s')\in S^2:s-s'=d\}.
\]
Then
\[
r(0)=n,
\qquad
\boxed{r(d)=1\quad(d\ne0).}
\tag{3}
\]

This is the strongest possible analogue of the repository's nonzero cubic chord divisor bound:
\[
r(d)\le M^{o(1)}.
\]

Also
\[
\sum_{d\in G}r(d)=n^2.
\tag{4}
\]

---

## 2. Every nonzero scalar level is high

Define the scalar autocorrelation exactly as in the \(C_4\) checkpoint:
\[
R_t
=
\sum_{d\in G}r(d)r(d-t).
\tag{5}
\]

For any \(t\ne0\), the two special terms \(d=0,t\) contribute \(n+n\), and every other one of the \(v-2\) values contributes \(1\). Hence
\[
R_t
=
2n+v-2.
\]
Using
\[
v=n^2-n+1,
\]
we get
\[
\boxed{
R_t=n^2+n-1
\qquad(t\ne0).
}
\tag{6}
\]

Thus **every** nonzero scalar level is simultaneously high at scale
\[
U\asymp n^2.
\]

There are
\[
v-1=n^2-n
\]
such high levels.

---

## 3. The six-scalar clique condition becomes vacuous

Take any four distinct group elements
\[
u_0,u_1,u_2,u_3\in G.
\]
All six pairwise differences are nonzero, so by (6)
\[
R_{u_i-u_j}
=
n^2+n-1
\]
for every \(i\ne j\).

Therefore the scalar-\(K_4\) conclusion
\[
\min_{i<j}R_{u_i-u_j}\gg U
\]
holds for **every** four-point scalar configuration with distinct vertices.

The number of ordered three-level triples
\[
(t_0,t_1,t_2)
=
(u_1-u_0,u_2-u_0,u_3-u_0)
\]
with four distinct scalar vertices is
\[
\asymp v^3
\asymp n^6.
\tag{7}
\]

So a fixed-fibre cap of order \(n^2\), together with the condition that all six scalar differences have mass \(\asymp n^2\), leaves an enormous support of possible three-level fibres.

This is the precise combinatorial failure mode anticipated in the main note:
the bad family can spread over many low/moderate-multiplicity level triples.

---

## 4. Explicit finite regression: \(G=\mathbf Z/13\mathbf Z\)

The smallest useful instance is
\[
S=\{0,1,3,9\}\subset\mathbf Z/13\mathbf Z.
\]

Its twelve ordered nonzero differences are the twelve nonzero residues exactly once. Thus
\[
r(0)=4,\qquad r(d)=1\ (d\ne0).
\]

For every \(t\ne0\),
\[
R_t=4+4+11=19.
\]

So already in this exact finite model:

- every nonzero chord has multiplicity one;
- every nonzero scalar level has exactly the same high autocorrelation;
- every four distinct scalar vertices form a six-high-difference clique.

The committed regression checks these identities directly.

---

## 5. What this does and does not refute

This is **not** a counterexample to the cubic integer theorem.

The model is cyclic and wraps around; its score set is not asserted to be
\[
P(A)\subset\mathbf Z
\]
for one fixed cubic on positive integer roots.

It is an exact countermodel to the abstract inference

\[
\boxed{
r(d)\le M^{o(1)}\ (d\ne0)
+
\text{all six }R_\Delta\text{ high}
+
\text{fixed-three-level fibre }O(n^2)
\Longrightarrow
\text{private }C_4\text{ target}.
}
\]

Therefore a successful continuation must use information absent from the Singer model.

---

## 6. Information that can still kill the model

### A. Integer no-wrap / cubic realization

The actual score differences live in \(\mathbf Z\), with
\[
S=P(A)
\]
for one fixed cubic and bounded root height. A theorem coupling high scalar autocorrelation at six related integer shifts to cubic secants would be genuinely new.

### B. Six rooted-book compatibility

The Singer model only captures the scalar value-difference side. It does not encode the fact that **the same twelve physical roots** support six rooted proper books, each with
\[
\gg U/\sqrt n
\]
genuine raw \((H,Q)\) labels.

This is exactly why the rooted-book information must be coupled across edges instead of discarded after proving scalar high levels.

### C. Four-star correlation with common physical stars

The scalar autocorrelation \(R_t\) forgets which chords meet at the same score star. The exact four-star formula retains four simultaneous three-point translate intersections. A weighted estimate must use that common-star coupling before summing the level triple.

### D. Variable-horizontal Lai--Wu information

The Singer model erases the ordinary chord displacement. Any adaptation which retains the actual horizontal coordinate can distinguish it.

---

## 7. Verifier verdict

**SURVIVES**

- minimal-bad switch argument producing three simultaneously high positive levels;
- exact four-star parameterization;
- \(M^{o(1)}n^2\) fixed-three-level hollow fibre;
- six-scalar clique inequality (1);
- six broad rooted proper books.

**FALSE SHORTCUT**

- use only nonzero chord thinness and the fact that all six scalar differences are high to sum the three-level fibres.

**UPDATED \(C_4\) P0**

The next theorem must couple at least one genuinely physical datum to the scalar tetrahedron:

1. several of the six rooted raw-moment books;
2. the common four-star incidence structure;
3. the actual integer/cubic secant geometry;
4. or the variable horizontal coordinate in a Lai--Wu-type estimate.

Another scalar \(R_t\)-only inequality cannot rule out the Singer geometry.

No scalar-eighth closure is claimed.


---

## Addendum — Singer also saturates the six rooted proper-book sizes

The earlier scalar-only countermodel can be strengthened.

Let
\[
S\subset G,\qquad |S|=n,\qquad |G|=v=n^2-n+1
\]
be a cyclic Singer difference set, so every nonzero difference has a unique
ordered representation by roots in \(S\).

For a directed anchor pair
\[
(a',a),\qquad H=a'-a\ne0,
\]
define the same rooted proper book as in the physical \(C_4\) route:
\(c\) belongs when
\[
c=u-v,\qquad c-H=u'-v'
\]
and the six roots
\[
a',a,u,v,u',v'
\]
are pairwise distinct.

Exactly as in the long-necklace Singer audit, only \(O(n)\) marks fail
properness:

- witness pairs meeting one of the two anchor roots contribute \(O(n)\);
- equal corresponding witness endpoints reduce to the unique representation
  of \(H\);
- crossed endpoint coincidences are controlled by the Sidon sum property and
  contribute \(O(n)\).

Hence uniformly in every nonzero anchor,
\[
\boxed{
B_{a',a}
=
v-O(n)
=
n^2-O(n).
}
\tag{8}
\]

At the Singer scalar scale
\[
U\asymp n^2,
\]
the physical \(C_4\) high-book threshold is
\[
U/\sqrt n\asymp n^{3/2}.
\]
Therefore every Singer anchor is not merely high-book but satisfies
\[
\boxed{
B_{a',a}\gg n^2\gg U/\sqrt n.
}
\tag{9}
\]

### Six disjoint rooted anchors occur for almost every scalar tetrahedron

Normalize a scalar tetrahedron as
\[
(0,t_1,t_2,t_3)\in G^4
\]
with all four vertices distinct.

Its six oriented edge differences are the six nonzero linear forms
\[
t_1,\ t_2,\ t_3,\ t_2-t_1,\ t_3-t_1,\ t_3-t_2.
\]

Each difference has one unique directed anchor pair in \(S^2\).

Count tetrahedra for which two of those six anchor pairs share a root.

The number of ordered pairs of nonzero Singer differences whose directed
representations share at least one root is
\[
O(n^3):
\]
choose the shared root and the other two endpoints.

For any fixed pair of distinct tetrahedron edge forms, the map
\[
(t_1,t_2,t_3)\mapsto(d_1,d_2)
\]
has rank two with a unimodular \(2\times2\) minor, so every prescribed pair
\((d_1,d_2)\) has exactly \(v\) choices for the remaining scalar coordinate.

Thus one pair of edge roles contributes at most
\[
O(n^3v)=O(n^5)
\]
bad scalar triples.

There are only \(\binom62=15\) role pairs. Hence the total number of
tetrahedra with any shared anchor root is
\[
O(n^5).
\]

But the total number of distinct scalar triples is
\[
v^3-O(v^2)=\Theta(n^6).
\]

Therefore
\[
\boxed{
\Theta(n^6)
}
\tag{10}
\]
normalized scalar tetrahedra have **six pairwise endpoint-disjoint rooted
anchor secants**.

For every one of them:

- all six nonzero scalar differences have
  \[
  R_\Delta=n^2+n-1\asymp U;
  \]
- all six rooted proper books have
  \[
  B\asymp n^2\gg U/\sqrt n;
  \]
- the six chosen anchor pairs are mutually endpoint-disjoint.

## Sharpened no-go

Consequently the following abstract package is still insufficient:

\[
\boxed{
\begin{array}{c}
\text{nonzero chord fibre }1,\\
\text{six high scalar differences},\\
\text{six broad rooted proper books},\\
\text{six endpoint-disjoint rooted anchor pairs}.
\end{array}}
\]

All four properties coexist on \(\Theta(n^6)\) scalar tetrahedra in the
Singer model.

This does **not** refute the physical cubic \(C_4\) theorem. The Singer model
does not encode the exact common four-star / hollow switch which couples the
six book alternatives inside one integer cubic lift.

So the surviving physical datum has now been isolated more sharply:

> the next \(C_4\) theorem must use **compatibility of several book choices
> inside the same four-star/hollow lift**, actual integer cubic geometry, or
> a variable-horizontal incidence theorem.

Book cardinalities and scalar weights alone cannot close the branch.
