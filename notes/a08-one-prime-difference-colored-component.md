# A08: one-prime score components are difference-colored and square-root expansion is sharp

Status: **PROVED exact model / obstruction.**

The repeated-color classification from A08.8 can be pushed to a complete
finite-field normal form for the pure cube at inert primes.

For
\[
p\equiv2\pmod3
\]
and one fixed same-sign pair-score potential \(S\ne0\), the \(p\)-colored
root-pair component is naturally a difference-colored bipartite graph:
\[
r(X,Y)=X-Y.
\]

After deleting the current local bad loci, it still has
\[
p^2-O(p)
\]
generic edges but only
\[
p-O(1)
\]
occupied chord-score residues.

Thus the forced \(r\)-support is only of square-root size relative to the
edge count, and this is sharp.  Moreover the occupied \(r\)-set can be almost
all of \(\mathbf F_p\), so both its additive and multiplicative set energies
are maximal-order.

This rules out two more possible successors:

- positive-power expansion of the \(r\)-support beyond \(E^{1/2}\);
- a generic low additive/multiplicative energy theorem for the unweighted
  \(r\)-support.

The surviving gain must use the **matching weights / signed Fourier
orthogonality across the \(r\)-rows**, not set expansion.

## 1. Exact coordinate model

Take the pure cube
\[
P(x)=x^3
\]
and a prime
\[
p\equiv2\pmod3.
\]
The cube map is a permutation of \(\mathbf F_p\).

Fix
\[
S\in\mathbf F_p^\times.
\]
For each
\[
X\in\mathbf F_p
\]
there is a unique ordered pair vertex
\[
U_X=(x_X,w_X)
\]
with
\[
x_X^3=X,\qquad
w_X^3=S-X.
\tag{1}
\]
Hence
\[
x_X^3+w_X^3=S.
\]

Use the same parameterization for the inner pair vertices
\[
V_Y=(y_Y,z_Y),
\qquad
y_Y^3=Y,\quad
z_Y^3=S-Y.
\tag{2}
\]

For every \(X,Y\),
\[
t(U_X,V_Y)
=
x_X^3-y_Y^3-z_Y^3+w_X^3
=0
\pmod p.
\]
Thus every potential edge is \(p\)-marked before the local generic cuts.

The first chord-score residue is
\[
r(X,Y)
=
x_X^3-y_Y^3
=
\boxed{X-Y}.
\tag{3}
\]
The second chord has the same score because
\[
z_Y^3-w_X^3
=(S-Y)-(S-X)
=X-Y.
\]

Therefore the full \(p,S\)-component is exactly the difference coloring of
\[
\mathbf F_p\times\mathbf F_p.
\]

## 2. Every \(r\)-row is a perfect matching

Fix
\[
r\in\mathbf F_p.
\]
Equation (3) gives
\[
Y=X-r.
\]
So before generic cuts there is exactly one edge of color \(r\) incident to
each outer vertex and exactly one incident to each inner vertex.

Thus the full \(r\)-class is a perfect matching of size \(p\).

After arbitrary deletions it remains a matching, recovering A08.8:
\[
\boxed{
\deg_{G_{p,r}}\le1.
}
\tag{4}
\]

## 3. Only \(O(p)\) edges fail the current generic conditions

There are \(p^2\) ordered potential edges.

### Repeated roots

A pair vertex itself has a repeated endpoint only when
\[
X=S-X,
\]
which occurs for at most one \(X\).  Edges incident to the exceptional outer
or inner vertex cost \(O(p)\).

For two nondegenerate pair vertices, a cross-root coincidence forces
\[
Y=X
\quad\text{or}\quad
Y=S-X,
\]
again giving only \(O(p)\) edges.

### Ordinary defect

The ordinary edge defect is
\[
h=(x_X+w_X)-(y_Y+z_Y).
\]
If \(h=0\), the two pair vertices have both the same ordinary sum and the same
cube sum \(S\).  Their product is then forced by
\[
S=s^3-3(\text{product})s.
\]
Since \(S\ne0\), \(s\ne0\), so the unordered pair is uniquely determined.
Hence a four-distinct edge cannot have \(h=0\).

### Square defect

If
\[
q=x_X^2+w_X^2-y_Y^2-z_Y^2=0,
\]
then the inner pair has fixed cube sum \(S\) and fixed square sum \(Q\), where
\(Q\) is supplied by the outer pair.

Write
\[
s=y+z,\qquad u=yz.
\]
From
\[
y^2+z^2=s^2-2u=Q
\]
we get
\[
u=(s^2-Q)/2.
\]
The cube sum condition becomes
\[
s^3-3us=S,
\]
or one cubic equation for \(s\).  Hence there are at most three sums and at
most two orientations for each.  Thus each outer pair has at most six
\(q=0\) inner partners:
\[
O(p)
\]
bad edges in total.

### Secant determinant

Away from repeated roots, the chord gaps are nonzero.  The condition
\[
\Delta=0
\]
is therefore equality of the two chord sums:
\[
x_X+y_Y=z_Y+w_X.
\]
For fixed outer pair this fixes the difference \(y_Y-z_Y\).  Together with
\[
y_Y^3+z_Y^3=S
\]
it gives a cubic equation for one inner endpoint, hence only \(O(1)\) inner
partners.  Globally this is \(O(p)\).

### Exceptional slope

The remaining bad slopes solve
\[
1+3\mu^2=0.
\]
But for \(p\equiv2\pmod3\), \(-3\) is a quadratic nonresidue.  Indeed a
square root of \(-3\) would produce a nontrivial cube root of unity in
\(\mathbf F_p\), forcing \(3\mid p-1\), contradiction.

Hence the exceptional-slope branch is empty.

Combining the cases,
\[
\boxed{
E_{\rm generic}(p,S)=p^2-O(p).
}
\tag{5}
\]

## 4. The \(r\)-support is only square-root size, and this is optimal

Every \(r\)-class is a matching of size at most \(p\).  Therefore (5) gives
\[
|\operatorname{supp} r|
\ge
\frac{p^2-O(p)}{p}
=
p-O(1).
\tag{6}
\]
There are at most \(p\) possible residues, so
\[
\boxed{
|\operatorname{supp} r|
=
p-O(1)
\asymp
E_{\rm generic}^{1/2}.
}
\tag{7}
\]

Thus an expansion claim of the form
\[
|\operatorname{supp}r|
\ge E^{1/2+\delta}
\]
for any fixed \(\delta>0\) is false even on the complete generic one-prime
model.

Square-root support is the best possible scale.

## 5. The unweighted \(r\)-support can have maximal additive and multiplicative energy

Since the occupied set \(R\subseteq\mathbf F_p\) has
\[
|R|=p-O(1),
\]
Cauchy gives
\[
E^+(R)
\ge
\frac{|R|^4}{p}
=
p^{3-o(1)}.
\tag{8}
\]
The trivial upper bound is \(E^+(R)\le |R|^3\), so
\[
\boxed{
E^+(R)\asymp p^3.
}
\tag{9}
\]

After removing \(0\), the same argument in the multiplicative group gives
\[
\boxed{
E^\times(R\setminus\{0\})\asymp p^3.
}
\tag{10}
\]

Therefore a generic sum-product theorem or an assertion that the occupied
score residues have low unweighted additive/multiplicative energy cannot
supply the missing power.

The set of colors itself may be maximally structured.

## 6. A critical-height integer realization

The finite-field model is compatible with the repository's natural
\(M\asymp n^2\) scale.

Represent each root residue
\[
a\in\{0,\ldots,p-1\}
\]
by the positive integer
\[
\widetilde a
=
p+(p+1)a.
\tag{11}
\]
Then
\[
\widetilde a\equiv a\pmod p,
\]
the \(p\) integers are distinct, and
\[
\max\widetilde a
=
p+(p+1)(p-1)
=
p^2+p-1
\asymp p^2.
\]
Thus
\[
n=p,\qquad M\asymp p^2.
\]

All local \(p\)-mark and genericity statements are unchanged, because they
depend only on the residues.

So this is not an artifact of placing \(n=p\) roots in an interval of length
\(p\); it persists at the critical quadratic ambient scale.

## 7. Exact \(p=101\) certificate

Take
\[
p=101,\qquad S=1.
\]
Exhaustive exact enumeration gives:

- total potential edges: \(10201\);
- repeated-root failures: \(401\);
- additional \(q=0\) failures: \(80\);
- additional \(\Delta=0\) failures: \(100\);
- exceptional-slope failures: \(0\);
- generic edges:
  \[
  \boxed{9620};
  \]
- occupied score residues:
  \[
  \boxed{100};
  \]
- every nonzero \(r\) occurs;
- each occupied matching contains between \(92\) and \(98\) retained generic
  edges.

Thus
\[
E=9620,\qquad
|\operatorname{supp}r|=100\asymp\sqrt E.
\]

Here the support is exactly
\[
\mathbf F_{101}^\times.
\]
Its exact additive energy is
\[
100\bigl(100+99^2\bigr)=990100,
\]
and its multiplicative energy is
\[
100^3=1000000.
\]

## 8. Strongest surviving replacement

The one-prime geometry has now reached its natural obstruction.

What is true:

- one \(p,S\)-component has \(p^2-O(p)\) generic edges;
- each \(r\)-row is a matching;
- one needs \(p-O(1)\) score rows;
- rectangle colors satisfy additive parallelogram laws.

What is false:

- positive-power support expansion beyond square root;
- low additive energy of the \(r\)-support;
- low multiplicative energy of the \(r\)-support;
- a monochromatic-\((p,r)\) rectangle.

Therefore the next gain cannot be set-theoretic.  It must use the **signed
weights on the matching decomposition**
\[
G_{p,S}
=
\bigcup_r G_{p,S,r}
\]
and exploit Fourier / vector cancellation across \(r\).

This is precisely the form of A01's current target.

## 9. Next A08 target

Attack candidate signed inequalities, not support statements.

The exact full-residue model provides a sharp test bed: any proposed
vector/signed dispersion inequality should first be evaluated on the
difference-colored complete bipartite graph
\[
r=X-Y.
\]

A correct inequality should gain from character orthogonality on this model,
whereas any inequality based only on unweighted support or energy will be
sharp or false.
