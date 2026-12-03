# Adversarial verifier tool — weighted finite-field hypersurface transfer on actual integer roots

**Status:** proved reusable counting lemma.

This checkpoint isolates the finite-field counting principle used in the
fixed-outer Jacobian audit.

It is deliberately stated on the **actual integer root set**, with residue
collisions retained. It is useful whenever a bad physical carrier is cut out
by one nonzero bounded-degree polynomial modulo a genuine first/native prime.

## 1. Setup

Let
\[
A\subset[1,M]\cap\mathbf Z,
\qquad |A|=n,
\]
and let \(p\) be a prime.

For \(r\in\mathbf F_p\), define the residue multiplicity
\[
w(r)
=
\#\{a\in A:a\equiv r\pmod p\}.
\]
Then
\[
\sum_rw(r)=n
\]
and
\[
\boxed{
\|w\|_\infty
\le
1+\frac Mp.
}
\tag{1}
\]

Let
\[
F\in\mathbf F_p[x_1,\ldots,x_k]
\]
be a nonzero polynomial of total degree at most \(D\), where \(D\) is fixed.

## 2. Weighted Schwartz--Zippel

The number of original integer tuples whose residues lie on the hypersurface
is
\[
N_F(A)
=
\sum_{\substack{r_1,\ldots,r_k\in\mathbf F_p\\
F(r_1,\ldots,r_k)=0}}
w(r_1)\cdots w(r_k).
\]

Then
\[
\boxed{
N_F(A)
\le
C_D
\left(1+\frac Mp\right)
n^{k-1}.
}
\tag{2}
\]

One may take \(C_D=O_k(D)\) for fixed \(k\).

### Proof

Induct on \(k\).

For \(k=1\), a nonzero degree-\(D\) polynomial has at most \(D\) residue
roots, each carrying weight at most \(\|w\|_\infty\).

For \(k>1\), write
\[
F(x',x_k)
=
\sum_{j=0}^d f_j(x')x_k^j
\]
and choose one nonzero coefficient polynomial \(f_{j_0}\).

For a prefix \(x'\) on which not all \(f_j\) vanish, the last-variable
polynomial is nonzero and contributes weighted mass at most
\[
D\|w\|_\infty.
\]
Summing all prefix weights gives
\[
D\|w\|_\infty n^{k-1}.
\]

The exceptional prefixes on which every \(f_j\) vanishes lie in particular
on
\[
f_{j_0}(x')=0.
\]
By induction their weighted prefix mass is
\[
O_D(\|w\|_\infty n^{k-2}).
\]
The unrestricted last variable contributes total weight \(n\), giving the
same
\[
O_D(\|w\|_\infty n^{k-1})
\]
scale.

This proves (2).

## 3. Critical-height form

If
\[
p\asymp M,
\]
then
\[
\|w\|_\infty=O(1)
\]
and
\[
\boxed{
N_F(A)\ll_D n^{k-1}.
}
\tag{3}
\]

Thus one genuine nonzero bounded-degree modular equation removes one full
Cartesian root power even for a completely arbitrary integer root set.

No equidistribution assumption on \(A\bmod p\) is needed.

## 4. Why prefix specialization is unnecessary

Suppose
\[
F(x,y)
\]
has center variables \(x\) and prefix/outer variables \(y\).

A common but unnecessarily difficult route is:

1. fix \(y\);
2. ask whether \(F(\cdot,y)\) is identically zero;
3. classify exceptional \(y\)'s;
4. count the remaining \(x\)'s.

For a global raw-tuple count this is not needed.

If the universal polynomial
\[
F(x,y)
\]
is nonzero, apply (2) directly to all variables \((x,y)\). Every exceptional
specialization is already included in the single hypersurface count.

This is exactly what removes the fixed-outer Jacobian specialization problem.

## 5. Rational functions and denominator charts

If the physical bad locus is defined by a rational identity
\[
R_1/R_2=0
\]
or by a Jacobian of rational functions, clear the fixed denominators and
obtain one polynomial
\[
F.
\]

If \(F\not\equiv0\pmod p\), (2) bounds its full zero set.

The count may include extra points where the rational chart is undefined.
That is harmless for an upper bound.

Separate denominator/role equations which are not automatically included are
themselves bounded-degree polynomial carriers and obey the same estimate.

## 6. Good-prime requirement

A characteristic-zero formula
\[
F\in\mathbf Z[x_1,\ldots,x_k],
\qquad
F\not\equiv0
\]
can reduce to the zero polynomial only for primes dividing the content of all
coefficients.

Hence only finitely many fixed bad primes must be removed.

If \(F\) has fixed rational coefficients, first clear their fixed
denominators.

This is a no-exponent refinement of every growing root-scale / first-prime
bank.

## 7. What the lemma does not say

Equation (2) is a **raw root-tuple** count.

It does not automatically preserve a relative saving after arbitrary
positive weights are placed on the tuples. A weighted scalar source can
concentrate on the hypersurface.

Therefore after using (2), one must still audit:

- reciprocal original-row weights;
- repeated outer-record copies;
- prefix multiplicities;
- projection/synthesis order.

The lemma removes one raw Cartesian degree; it does not by itself prove an
operator norm or scalar energy bound.

## 8. Safe verifier rule

Whenever a candidate obstruction is presented as
\[
\boxed{
F(\text{actual roots})\equiv0\pmod p
}
\]
with \(F\) bounded-degree and universally nonzero, record immediately:
\[
\boxed{
\text{raw carrier}
\ll_D
(1+M/p)n^{k-1}.
}
\]

Do **not** demand integer exactification unless a later argument needs the
characteristic-zero identity itself.

Do **not** count a second \(n^{-1}\) from another polynomial equation unless
independence / codimension two is proved.
