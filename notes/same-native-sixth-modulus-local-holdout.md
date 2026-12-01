# A local obstruction at the sixth-power modular shadow

The [exact anchored Fourier model modulo \(r^6\)](same-native-anchor-jet-and-terminal-cofactor.md#4-an-exact-finite-fourier-model-at-original-modulus-r6)
cannot be assumed to have a uniform diagonal bound at
each native prime separately. The following is a real
integer input, with actual light rows, native depth two,
distinct unit derivatives, the same actual owner pair
on the two records, and even a true independent own
prime. It has many false completions in the enlarged
modular model after the known cofactor, terminal-score
and determinant deletions. The full integer scalar
equation **does** remove their excess. This is not a
counterexample to the exact problem or to a strong
bound averaged over many primes on a common input.

## 1. Actual roots in six compatible short digit lanes

Take a large prime \(r\asymp Q=n^{1/2+\beta}\), small
fixed \(0<\beta<1/6\), and \(M\asymp n^2\).
Let \(K\asymp M/r^3\), so \(K\to\infty\) and \(K=o(r)\).
The ambient constant in the following short windows
is chosen so every actual root is in \([1,M]\).
For pure cubes and
\[
           (A_1,A_2,A_3)=(1,2,3),\qquad
           (\sigma_1,\sigma_2,\sigma_3)=(5,1,-1),
\]
take the six actual role sets with roots
\[
       P_i=A_i+r^2(\sigma_i+r m_i),\qquad
       Q_i=A_i+r^2(-\sigma_i+r n_i).
\]
For both \(m_i,n_i\) take integer intervals of length
\(\asymp K\) about \(iT\), where \(T\asymp K\)
is a sufficiently small fixed fraction of \(M/r^3\).
These intervals can be centered on multiples of 18.
All six role sets are disjoint: different \(i\)'s
differ modulo \(r\), and opposite branches of an
\(i\) differ modulo \(r^3\). The three actual native
ordinary contacts \(P_i,Q_i\) have exact depth two
and unit distinct derivatives \(3A_i^2\bmod r\).
The actual ordinary whole defect is
\[
    \sum_i(P_i-Q_i)=r^2\bigl(10+r\sum_i(m_i-n_i)\bigr),
\]
never zero at the large primes.

Fix the two **actual** owners \(x=P_1,u=Q_2\) from
the smaller centered subintervals. The moving true
roles are \(y=Q_1,c=P_2,v=P_3,d=Q_3\).
The erased true score \(D=x^3-u^3\) is a fixed
nonzero integer for all the choices at these owners.
It is not replaced by a suitable residue or reassigned
to a different anchor as the mates vary.

## 2. Many true modular candidates, but small exact degree

Impose the two literal linear equations
\[
          \sum_i A_i^2(m_i-n_i)=0,qquad
          \sum_i A_i\sigma_i(m_i+n_i)=0.                     \tag{1}
\]
Their right sides at \(m_i=n_i=iT\) vanish.
Since also \(\sum_i A_i^2\sigma_i=0\), expanding actual
cubes gives precisely \(r^6\mid\sum_i(P_i^3-Q_i^3)\)
for every solution of (1). For fixed owner indices
\(m_1,n_2\), choose \(n_1,m_2\) in sufficiently smaller
centered intervals, for example both multiples of 18.
Both remaining actual indices
\[
     m_3=(7m_1+8n_1+m_2+5n_2)/9,\qquad
     n_3=(8m_1+7n_1+5m_2+n_2)/9
\]
are then integers within their desired original
intervals. Choose the owner indices to be multiples
of 18 also. There are \(\gg K^2\) actual choices per
owner pair before any optional own-prime marking.

The exact carry in this construction is
\[
 \frac{\sum_i(P_i^3-Q_i^3)}{r^6}
      =3\sum_i A_i(m_i^2-n_i^2)
           +\sum_i\bigl((\sigma_i+r m_i)^3-
                              (-\sigma_i+r n_i)^3\bigr).
\]
After fixing the two owners and one free index \(n_1\),
this is a genuine cubic in \(m_2\). Its leading
coefficient is
\[
                  r^3(1+(1/9)^3-(5/9)^3)=605r^3/729\ne0 .
\]
Consequently at most \(O(K)\) of the displayed candidates
at one actual owner pair have zero scalar carry.
This bound concerns these positions, not every solution
on any padded input. In particular most of the weighted
modular degree from this small block is genuinely false
as an exact cubic correlation.

## 3. No reliance on the paid paired residue coincidences

For two candidates at the same actual owner pair,
exclude equality of any of their four moving roots.
For each first candidate these exclude at most
\(O(K)\) second positions, because each moving root
depends nontrivially on the two free variables by
the displayed linear equations. Across distinct
roles no such collision is possible.

The terminal score \(V=P_3^3-Q_3^3\) has normalized
score residue modulo \(r^2\) depending injectively
on the short integer \(m_3-n_3\) over its variation
range: its first two digits are
\[
             V/r^2\equiv 3A_3^2(2\sigma_3+r(m_3-n_3))
                                      \pmod{r^2}.
\]
The terminal center \(S=P_3+Q_3=2A_3+r^3(m_3+n_3)\).
The true cofactor \(\Xi=4V/(P_3-Q_3)\) satisfies
\(\Xi\equiv3 S^2\pmod{r^4}\), injective over the
short integer variation of \(m_3+n_3\) (while the
cofactor's first three digits are common to this
role). Reusing either of the two more precise
residue labels above excludes only a real affine
line of free index pairs, thus \(O(K)\) alternatives.

The true normalized mate gaps at the owners are
\[
          a=(c-u)/r^2=2\sigma_2+r(m_2-n_2),\qquad
          b=(y-x)/r^2=-2\sigma_1+r(n_1-m_1).
\]
Their pair determinant always contains \(r\), and it
is exactly depth one apart from the affine line
\[
        \sigma_2(n'_1-n_1)+\sigma_1(m'_2-m_2)=0 .
\]
Indeed expansion modulo \(r^2\) gives this linear
factor times \(2r\); all its real variation is
\(O(K)=o(r)\), so congruence modulo \(r\) is literal.
Thus all these exclusions cost only \(O(K)\) second
candidates per first. There are \(\gg K^2\) owner pairs
and \(\gg K^4\) surviving ordered pairs per owner,
giving \(\gg K^6\) for the enlarged residue model.
All eight outputs are actual and distinct. The
terminal scores need not agree modulo \(r^4\) or the
terminal cofactors modulo \(r^4\); they are deliberately
chosen not to. The two retained exact four-root
scores need **not** agree with each other, nor
with the true erased anchor score: equality
is asserted only at the displayed modulus.

## 4. Independent actual own-prime option and scale

One may impose the actual own prime \(p>3,\ p\ne r\),
either fixed or in a separate growing small band
with \(P\asymp p\) and \(P^2=o(K)\).
The owner condition \(x=u\pmod p\) selects one
class of \(n_2\) for each \(m_1\) (the coefficient
\(r^3\) is a unit). The other two actual own contacts
\(y\equiv v,c\equiv d\pmod p\) give two affine
equations in the free variables \((n_1,m_2)\).
Up to the unit factor \(r^3\) their matrix is
\[
                           \frac19
                             \begin{pmatrix}1&-1\\-7&4\end{pmatrix},
\]
of nonzero determinant \(-1/27\), a unit outside
the excluded primes. Thus independent mod-18
integrality and the prescribed own residues leave
\(\gg K^2/P\) owners and \(\gg K^2/P^2\) candidate
records per owner. One can even require exact
depth one on all three own gaps: among lifts
modulo \(p^2\) each gap excludes only its one
linear zero set at the second digit. The owner
coefficient is a unit, and the same residual
matrix for the two mate gaps is invertible.
The physical intervals are longer than \(p^2\),
so a fixed positive fraction remains. Per
fixed first record each of the boundedly many exceptional affine
lines in §3 contains only \(O(1+K/P)\) points inside the actual
fixed free residue class, hence negligible compared with \(K^2/P^2\).
The paired residue lower is then \(\gg K^6/P^5\).
Exact-zero candidates can similarly be bounded by
\(O(1+K/P)\) in the owner-restricted free box.

All the displayed root families can be kept in a
single actual padded \(n\)-element input on
\([1,M]\) with lightness at the finitely many actual
moduli \(p,r,pr\). Indeed every ordinary \(r\) row
carries only \(O(K)=o(n/r)\) model roots, and each
\(pr\) cell only \(O(1+K/p)=o(n/(p r))\),
since the coefficient of \(j\) in each root is
the \(p\)-unit \(r^3\). Pad greedily with a large
constant times the desired capacities on the
finitely many moduli; the union of their saturated
residue classes forbids only a small fraction of
\([1,M]\). The raw bank on the six actual model
roles at this prime has size \(O(K^2)\); use this
actual role-restricted bank for the local contrast.
Its raw squared size is \(O(K^4)\), so the local
modular lower is power-larger whenever \(P^5\ll K^2\)
with margin, in particular for fixed \(p\).

This does **not** provide a summed lower exceeding the
global raw threshold \(n^4/Q\), since the model is
constructed for one prime and the much larger whole
root set may be used in an averaged estimate. It rules
out a uniform one-prime diagonal estimate for arbitrary
true weighted residue rows as a substitute for the
exact anchored score. Its excess sits inside fixed
third-digit lanes, where the
[exact third-digit theorem](same-native-third-digit-lattice-completion.md)
gives the needed linear bound for the genuine scalar.

[Exact finite regression](../experiments/same_native_sixth_modulus_holdout_checks.py)
uses (p=5,r=1009). It finds two genuine depth-two
residue records with the same physical owners, exact
own depth one, distinct unit native derivatives and
eight distinct displayed roots. The terminal score
and cofactor residues differ at the required depth,
and the actual mate determinant has valuation one.
Both exact carries are nonzero and unequal. The
given (D) is the actual binary cube-difference
anchor in both records, not an interpolated value.
