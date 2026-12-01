# A01 — finite-field cofactor orthogonality and the score-chirp large sieve

Status: **PROVED analytic tools; application to the full row-normalized walk remains OPEN.**

Let
\[
P(X)=aX^3+bX^2+cX+d
\]
and let \(p>3\) be a prime with \(p\nmid a\). For a gap
\(j\in\mathbf F_p\), define the normalized cubic cofactor polynomial
\[
q_j(y)
=
a\big((y+j)^2+(y+j)y+y^2\big)+b(2y+j)+c.
\]
Thus for \(j\ne0\),
\[
P(y+j)-P(y)=j\,q_j(y).
\]

## 1. Perfect orthogonality for the cofactor phases

Expanding,
\[
q_j(y)
=
3ay^2+(3aj+2b)y+(aj^2+bj+c).
\]
For two gaps \(j,k\),
\[
\boxed{
q_j(y)-q_k(y)
=
(j-k)\big(3ay+a(j+k)+b\big).
}
\tag{1}
\]
Hence for every nonzero additive frequency \(s\in\mathbf F_p^\times\),
\[
\sum_{y\in\mathbf F_p}
e_p\!\left(s(q_j(y)-q_k(y))\right)
=
\begin{cases}
p,&j=k,\\
0,&j\ne k.
\end{cases}
\tag{2}
\]

Therefore the \(p\) vectors
\[
v_j(y)=p^{-1/2}e_p(sq_j(y))
\]
form an orthonormal basis of \(\ell^2(\mathbf F_p)\). Equivalently, for
arbitrary coefficients \(c_j\),
\[
\boxed{
\sum_{y\in\mathbf F_p}
\left|
\sum_jc_j e_p(sq_j(y))
\right|^2
=
p\sum_j|c_j|^2.
}
\tag{3}
\]

This is an exact large-sieve identity, with no loss and no exceptional
pair of distinct gaps.

## 2. The full pair-score chirp has square-root operator norm

Define, for \(s\ne0\),
\[
(T_sf)(j)
=
\sum_{y\in\mathbf F_p}
f(y)e_p\!\left(s(P(y+j)-P(y))\right).
\tag{4}
\]
Put
\[
g(y)=f(y)e_p(-sP(y)),\qquad h(x)=e_p(sP(x)).
\]
Then
\[
(T_sf)(j)=\sum_y g(y)h(y+j),
\tag{5}
\]
so \(T_s\) is a correlation/convolution operator. Fourier diagonalization
shows that its \(\ell^2\)-operator norm is
\[
\max_{\xi\in\mathbf F_p}
\left|
\sum_{x\in\mathbf F_p}
e_p(sP(x)+\xi x)
\right|.
\]
The polynomial \(sP(x)+\xi x\) has degree three and nonzero leading
coefficient, so the classical Weil bound gives
\[
\left|
\sum_xe_p(sP(x)+\xi x)
\right|
\le2\sqrt p.
\]
Consequently
\[
\boxed{
\sum_{j\in\mathbf F_p}|(T_sf)(j)|^2
\le
4p\sum_y|f(y)|^2.
}
\tag{6}
\]

Thus the complete pair-score chirps themselves possess a uniform
square-root large-sieve bound across the gap variable.

## 3. Relation to the Type-II slope

For a first-prime record,
\[
jq_j(y)\equiv j'q_{j'}(w)\pmod p.
\]
The cofactor theorem (3) says that after an additive Fourier transform in
the cofactor coordinate, distinct gap rows are exactly orthogonal.
The full-score theorem (6) says that after retaining the product \(jq\),
the loss is only square-root at the complete-field operator level.

This is the correct finite-field geometry behind the A01 phrase
"signed dispersion": distinct gaps are not merely algebraically
different; their complete cofactor phases are orthogonal.

## 4. Why this does not yet close the arbitrary-\(A\) problem

The actual pair coefficient at gap \(j\) has the form
\[
u_{y+j}\overline{u_y}\,
1_A(y+j)1_A(y),
\]
which depends on both \(j\) and \(y\). It is **not** a single vector
\(f(y)\) to which (6) can be applied simultaneously for all gaps.

Equivalently, after setting
\[
b_s(x)=u_x1_A(x)e_p(sP(x)),
\]
the actual gap sum is the autocorrelation/cross-correlation
\[
\sum_yb_s(y+j)\overline{b_s(y)}.
\]
Its \(\ell^2\) norm over \(j\) is an additive-energy quantity of the
physical support and can be as large as the usual structured-set scale.
Multiplying by the cubic phase does not change this obstruction because
the original weights are arbitrary complex numbers.

So one may **not** insert (6) into the proof as if the edge weights were
separable. The true successor must combine this complete-field
orthogonality with one of the structures already supplied by the
first-prime walk:

- the positive row normalization \(1/N_g\);
- the almost-injective exact \((t,j,j')\) cells;
- the nonzero determinant;
- or the primitive conductor \(t/\gcd(t,\Delta)\).

The theorem is a reusable kernel, not a completed weighted estimate.
