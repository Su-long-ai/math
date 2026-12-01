# A01 — joint cofactor/secant determinant code has constant fibre

Status: **PROVED.**  This integrates A01 with the latest main-branch
smooth-secant cleanup.

## 0. Two determinants: keep the notation separate

For two first chords
\[
(x,y),\qquad (z,w),
\]
put
\[
j=x-y,\quad s=x+y,\qquad
j'=z-w,\quad s'=z+w,
\]
and
\[
q=\frac{P(x)-P(y)}{j},\qquad
q'=\frac{P(z)-P(w)}{j'}.
\]

A01 uses the **cofactor determinant**
\[
\boxed{\Omega=jq'-j'q.}\tag{1}
\]

The latest main-branch note
generic-first-prime-smooth-secants.md uses the distinct
**secant determinant**
\[
\boxed{D_{\rm sec}=jj'(s'-s).}\tag{2}
\]

Both are nonzero modulo every retained good first prime after the combined
A01/main cleanup.  They should not be denoted by the same symbol.

Let the common nonzero pair-score residue be
\[
g\equiv jq\equiv j'q'\pmod p.
\tag{3}
\]

## 1. The cofactor determinant fixes the gap ratio up to two choices

Because \(q=g/j\) and \(q'=g/j'\) modulo \(p\),
\[
\frac{\Omega}{g}
=
\frac{j}{j'}-\frac{j'}j.
\tag{4}
\]
Put
\[
r=\frac{j'}j\in\mathbf F_p^\times.
\]
Then
\[
\boxed{
r^2+\frac{\Omega}{g}r-1=0.
}\tag{5}
\]
Thus fixed nonzero \((g,\Omega)\) leaves at most two possible gap ratios.

Moreover \(\Omega\ne0\) implies
\[
r\ne\pm1.
\tag{6}
\]

## 2. Fixing the secant determinant makes the second sum a rational
function of the first gap

The common-score chord curve from the main branch is
\[
C_g:\qquad
a j^3+3aj s^2+4bjs+4cj=4g.
\tag{7}
\]
For a fixed admissible ratio \(r\), write
\[
j'=rj.
\]
If \(D=D_{\rm sec}\ne0\), then
\[
s'-s=\delta=\frac{D}{rj^2}.
\tag{8}
\]

The second chord also lies on \(C_g\).  Divide its equation by \(rj\),
divide the first by \(j\), and subtract.  One obtains
\[
a(r^2-1)j^2
+(6as+4b)\delta
+3a\delta^2
=
\frac{4g}{j}\left(\frac1r-1\right).
\tag{9}
\]
Since \(a,r,j,D\) are nonzero, this equation is linear in \(s\).
Hence \(s\) is uniquely determined by \(j\):
\[
s=
-\frac{
3D^2a+4Dbj^2r+aj^6r^4-aj^6r^2
+4j^3r^2g-4j^3rg
}{
6Darj^2
}.
\tag{10}
\]

## 3. A degree-12 equation for the first gap

Substitute (10) back into the first chord equation (7).  After clearing
the nonzero denominator \(12D^2ar^2j^3\), the result is a polynomial
equation
\[
\Phi_{g,\Omega,D,r}(j)=0
\tag{11}
\]
of degree at most \(12\).

Its degree-12 coefficient is
\[
\boxed{
a^2r^4(r-1)^2(r+1)^2.
}\tag{12}
\]
By (6) this is nonzero.  Therefore
\[
\#\{j\in\overline{\mathbf F}_p:\Phi(j)=0\}\le12.
\tag{13}
\]

For each \(j\), equation (10) fixes \(s\), then
\[
j'=rj,\qquad
s'=s+\frac{D}{rj^2}
\]
are fixed.  There are at most two values of \(r\) from (5).

Hence:

\[
\boxed{
\#\{(j,s,j',s')\in(\mathbf F_p)^4:
C_g(j,s)=C_g(j',s')=0,\ 
\Omega=\Omega_0,\ 
D_{\rm sec}=D_0\}
\le24
}
\tag{14}
\]
whenever
\[
g\Omega_0D_0\ne0.
\]

No smoothness hypothesis was needed for the algebraic fibre bound itself;
the main-branch smoothness cleanup remains useful for secant incidence
arguments around it.

## 4. Actual first chords inherit the same constant fibre

The strengthened first-prime inverse works inside a root core on which
\(P(A_p)\bmod p\) is injective.  Hence the root residues themselves are
injective.  Since \(p>2\),
\[
x=(s+j)/2,\qquad y=(s-j)/2
\]
and similarly for \(z,w\).

Thus every residue quadruple in (14) has at most one actual lift, and the
same bound holds for genuine first-chord pairs:
\[
\boxed{
m_{p,g,\Omega,D_{\rm sec}}\le24.
}
\tag{15}
\]

This is an absolute finite-field bound, independent of \(n,M,p\), the
sparse set, and the complex Fourier weights.

## 5. Row-flatness consequence

Let \(N_g\) be the number of first chords in the score row \(g\).
The positive conditional walk gives every ordered chord pair in that row
base weight
\[
\frac1{n^2N_g}.
\]
Therefore every joint determinant cell has positive mass at most
\[
\boxed{
\frac{24}{n^2N_g}.
}
\tag{16}
\]

The total positive mass contributed by one row is at most
\[
N_g/n^2.
\]
Hence its squared positive mass after grouping by
\((\Omega,D_{\rm sec})\) is at most
\[
\boxed{
\sum_{\Omega,D_{\rm sec}}
W_g(\Omega,D_{\rm sec})^2
\le
\frac{24}{n^4}.
}
\tag{17}
\]
Summing all nonempty score rows gives at most
\[
\boxed{
\sum_{g,\Omega,D_{\rm sec}}
W_g(\Omega,D_{\rm sec})^2
\le
\frac{24p}{n^4}.
}
\tag{18}
\]

At the fixed-ratio first-prime scale \(p\asymp n^2/D\), this is
\(O((Dn^2)^{-1})\) up to fixed constants.

## 6. What (18) does and does not give

Equation (18) proves very strong **two-dimensional label flatness inside
the true row normalization**.  It is exactly the kind of structure that
is lost if one first takes absolute values over all output labels.

It does not by itself bound the scalar conditional polynomial \(V_p\):
summing all determinant cells can still align their complex phases.
A Cauchy inequality over the number of cells would give back the lost
dimension.

Thus the next step must use a signed transform or a second arithmetic
comparison that sees the \((\Omega,D_{\rm sec})\) labels without paying
their cardinality.

The important change is that the required transform now acts on a family
whose positive coefficient vector already has \(\ell^2\)-mass
\(O(p/n^4)\), with **absolute constant fibres**.
