# Heavy synchronized strips are necessarily broad in both native code marginals

**Branch:** \`research/incidence-closure-no-prime-menu\`  
**Status:** proved a positive two-native broadness theorem on the durable root-private heavy-strip carrier. The unrestricted scalar eighth remains **OPEN**.

The current P0 asks whether a polynomial root-private synchronized strip can
avoid the available \(\ell^2\) / spectral estimates by collapsing its
assigned native code onto a very small support.

It cannot do so in either of the two natural native marginals.

Let
\[
\mathcal B=\{R_j:j\in J\},
\qquad |J|=K,
\]
be one root-private heavy strip on fixed \(p\)-rows \(i\ne i'\) and one
exact nonzero \(q\)-native level \(h\), as in
\`integrator-zero-curl-heavy-strip-inverse.md\`.

For two distinct leaves define the exact switching-centered code
\[
\tau_{jk}=C_{ik}-C_{ij},
\qquad
W_{jk}
=
-(A_k-A_j)(B_k-B_j),
\tag{1}
\]
where
\[
A_j=3(x_{ij}^2+w_{ij}^2),
\qquad
B_j=3(x_{i'j}^2+w_{i'j}^2).
\]

The preceding heavy-strip transversality theorem already gives, outside the
paid \(p\)-active branch,
\[
p\mid\tau_{jk},
\quad
q\nmid\tau_{jk},
\quad
q\mid h,
\quad
p\nmid h,
\tag{2}
\]
and only \(O(K)\) ordered pairs have
\[
W_{jk}\equiv0\pmod p.
\tag{3}
\]

The new statements are:

\[
\boxed{
\#\{(j,k):j\ne k,\ \tau_{jk}\equiv t\pmod q\}
\le K
}
\tag{4}
\]
for every \(t\in\mathbf F_q\), and

\[
\boxed{
\#\{(j,k):j\ne k,\ W_{jk}\equiv w\pmod p\}
\ll K^{3/2}+K
}
\tag{5}
\]
for every \(w\in\mathbf F_p^\times\).

Consequently
\[
\boxed{
|\{\tau_{jk}\bmod q:j\ne k\}|
\ge K-1
}
\tag{6}
\]
and, for polynomial \(K\),
\[
\boxed{
|\{W_{jk}\bmod p:j\ne k,\ W_{jk}\ne0\}|
\gg K^{1/2}.
}
\tag{7}
\]

Thus a surviving strip is genuinely diffuse in **both** perpendicular
native observables. A closure cannot come from a short \(\tau\)-menu or a
short nonzero \(W\)-menu.

## 1. The \(q\)-switching increment is a partial matching

Each occupied CRT cell \((i,j)\) has exact pair score \(C_{ij}\), and the
column label is exactly its \(q\)-residue. Therefore distinct columns have
distinct residues
\[
d_j:=C_{ij}\pmod q.
\tag{8}
\]

For an ordered leaf pair
\[
(j,k),
\]
\[
\tau_{jk}
=
C_{ik}-C_{ij}
\equiv
d_k-d_j
\pmod q.
\tag{9}
\]

Fix \(t\in\mathbf F_q\). For every source column \(j\), equation
\[
d_k=d_j+t
\]
determines at most one target column \(k\), because the \(d_k\)'s are
distinct.

Hence the directed graph of pairs with
\[
\tau_{jk}\equiv t\pmod q
\]
has out-degree at most one and therefore at most \(K\) edges. This proves
(4).

Since there are \(K(K-1)\) ordered distinct leaf pairs,
\[
|\operatorname{supp}(\tau\bmod q)|
\ge
\frac{K(K-1)}K
=
K-1,
\]
which is (6).

No additive-combinatorial theorem is needed; this is the literal CRT-column
injectivity.

## 2. A fixed \(p\)-score and potential have bounded physical fibre

Work on the paid-complement \(p\)-unit branch. The upper binary pairs all
have one fixed nonzero score residue
\[
c=C_{ij}\pmod p\ne0,
\tag{10}
\]
and the lower pairs all have
\[
d=C_{i'j}\pmod p=c-h\ne0.
\tag{11}
\]

For an unordered binary pair \(U=\{x,w\}\), put
\[
r=x+w,\qquad m=xw,
\]
and
\[
\Phi(U)=3(x^2+w^2).
\]

The depressed cubic score is
\[
C(U)=r^3-3rm+\kappa r.
\tag{12}
\]
Also
\[
\Phi=3(r^2-2m),
\qquad
m=\frac{r^2-\Phi/3}{2}.
\tag{13}
\]

Substituting (13) into (12) gives
\[
2C
=
-r^3+(\Phi+2\kappa)r.
\]
Thus fixed \((C,\Phi)\) forces
\[
\boxed{
r^3-(\Phi+2\kappa)r+2C=0.
}
\tag{14}
\]

For fixed \((c,\Phi)\) modulo \(p\), equation (14) has at most three
possible pair sums \(r\). Each \(r\) fixes \(m\) by (13), and then the two
roots are the roots of
\[
X^2-rX+m=0.
\]
Hence there are at most six ordered residue pairs, and at most three
unordered residue pairs.

The bank-first selected support is globally \(p\)-root-injective, so each
residue pair has only \(O(1)\) actual physical lifts.

Therefore
\[
\boxed{
(c,\Phi)
\Longrightarrow
O(1)\text{ actual upper binary pairs},
}
\tag{15}
\]
and the same holds for the fixed lower score \(d\).

It follows that the map from a strip leaf to its potential point
\[
\boxed{
R_j\longmapsto P_j:=(A_j,B_j)\in\mathbf F_p^2
}
\tag{16}
\]
has absolute \(O(1)\) physical multiplicity.

This is the only multiplicity input needed below.

## 3. Fixed nonzero \(W\) is a translated-hyperbola incidence graph

Fix
\[
w\in\mathbf F_p^\times.
\]

For two potential points
\[
P_j=(A_j,B_j),
\qquad
P_k=(A_k,B_k),
\]
the condition
\[
W_{jk}=w
\]
is
\[
\boxed{
(A_k-A_j)(B_k-B_j)=-w.
}
\tag{17}
\]

For one source point
\[
P=(a,b),
\]
the target points lie on the rectangular hyperbola
\[
\mathcal H_P(w):
\quad
(X-a)(Y-b)=-w.
\tag{18}
\]

Take two **distinct** source potential points
\[
P_1=(a_1,b_1),
\qquad
P_2=(a_2,b_2).
\]
A common target belongs to both hyperbolas. Subtracting their equations gives
the affine line
\[
X(b_2-b_1)+Y(a_2-a_1)
+a_1b_1-a_2b_2=0.
\tag{19}
\]

Because \(P_1\ne P_2\), this line is nonzero. Intersecting it with one
nondegenerate hyperbola (18) gives at most two geometric points.

Therefore the bipartite incidence graph between **distinct potential
points** on the source and target copies contains no \(K_{2,3}\).

By the standard Kővári--Sós--Turán bound, if \(N\) distinct potential
points occur,
\[
e_w
\ll
N^{3/2}+N.
\tag{20}
\]

The physical leaf-to-point multiplicity in (16) is \(O(1)\). Replacing each
potential point by its bounded number of physical leaves multiplies (20)
only by an absolute constant. Since \(N\le K\),
\[
\boxed{
e_w
\ll
K^{3/2}+K.
}
\tag{21}
\]

This proves (5).

No finite-field Szemerédi--Trotter theorem, density assumption, or prime-menu
count is used. The gain is the exact cubic physical pullback (15).

## 4. Zero \(W\) is even thinner

For completeness, the preceding heavy-strip theorem proves
\[
\boxed{
e_0
=
\#\{(j,k):j\ne k,\ W_{jk}=0\}
\ll K.
}
\tag{22}
\]

Indeed one factor
\[
A_k-A_j
\]
or
\[
B_k-B_j
\]
must vanish, and on each fixed \(p\)-score row that condition has constant
leaf degree.

Thus (21) is the only relevant bound for nonzero \(W\).

## 5. Lower bound for the \(p\)-product support

There are
\[
K(K-1)
\]
ordered distinct leaf pairs.

Remove the \(O(K)\) zero-\(W\) pairs from (22). For polynomial \(K\), the
remaining population is
\[
K^2(1-o(1)).
\]

Every fixed nonzero \(w\) carries at most
\[
O(K^{3/2})
\]
of these pairs by (21). Hence
\[
|\operatorname{supp}(W\bmod p)\setminus\{0\}|
\gg
\frac{K^2}{K^{3/2}}
=
\boxed{K^{1/2}}.
\tag{23}
\]

This is (7).

The exponent \(1/2\) is the natural \(K_{2,O(1)}\) incidence threshold.
Nothing here asserts a stronger Sidon law for the synchronized two-port
potential set.

## 6. Positive weighted form on the actual dyad

The deterministic heavy-strip inverse is an unweighted physical statement.
Before the two-port continuation, the repository refines the retained book
by the genuine \(q\)-row population
\[
N_{g(R)}\asymp G.
\]

After discarding the logarithmic number of other dyads, retain
\[
K'=K\,n^{-o(1)}
\]
leaves with comparable reciprocal-row factors.

On this subbook, any multiplicative positive leaf weight built from the
original fixed powers of \(N_{g(R)}^{-1}\) is comparable within
\(n^{o(1)}\). Therefore:

- a fixed \(q\)-increment cell carries at most
  \[
  n^{o(1)}K'
  \]
  times one typical ordered-pair weight;
- a fixed nonzero \(p\)-product cell carries at most
  \[
  n^{o(1)}(K')^{3/2}
  \]
  times one typical ordered-pair weight;
- the total distinct-pair mass is
  \[
  (K')^2n^{-o(1)}
  \]
  times that same typical weight.

Thus the support lower bounds (6)--(7) remain valid up to subpower factors
for the original reciprocal-row positive measure.

No crossed-row population is substituted for \(N_g\).

## 7. What this rules out

A heavy synchronized strip cannot satisfy any of the following proposed
closure mechanisms:

1. a subpower menu of \(q\)-switching increments;
2. a subpower menu of nonzero \(p\)-centered products;
3. concentration of almost all mass on the \(p\)-zero product;
4. a proof which first freezes one of those labels and then treats its
   freezing as a free positive saving.

The two marginals are **forced to be broad** by the physical cubic
structure.

This is consistent with the exact four-state theorem: the residual is
diffuse, not a hidden low-support code.

## 8. What does not follow

The two marginal lower bounds do **not** multiply.

It is possible abstractly for
\[
(\tau_{jk}\bmod q,W_{jk}\bmod p)
\]
to be strongly correlated, so (6) and (7) do not imply
\[
|\operatorname{supp}(\tau,W)|
\gg K^{3/2}.
\]

Likewise (21) is a positive incidence upper, not a signed cancellation
estimate.

Therefore the next theorem must use the **joint coupling** of the two
observables on the same physical leaf pair.

## 9. Exact successor

The current P0 can now be stated more sharply.

On a polynomial root-private synchronized strip:

- the \(q\)-increment coordinate is matching-broad;
- the nonzero \(p\)-centered-product coordinate is hyperbola-incidence broad;
- the exact \((h,\tau,W)\) physical fibres are already \(M^{o(1)}n\);
- rich bounded-degree exact carriers are already paid.

A closing theorem must therefore show one of:

1. the joint map
   \[
   (j,k)\mapsto
   (\tau_{jk}\bmod q,W_{jk}\bmod p)
   \]
   expands beyond both marginal thresholds unless a power-rich exact carrier
   appears;
2. the complete two-port word reservoir on the same strip has a strict
   signed/nonprincipal norm below the critical line;
3. a near-extremizer for the hyperbola \(K_{2,3}\) bound forces a
   characteristic-zero algebraic organization which the existing
   cross-prime carrier theorem pays.

Another small-support or fixed-label argument cannot close the remaining
mass.

**Main scalar eighth remains OPEN.**
