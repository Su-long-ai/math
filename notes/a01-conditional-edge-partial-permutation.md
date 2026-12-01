# A01 — exact partial-permutation structure and Schur norm of the conditional edge matrix

Status: **PROVED.**  The final character-twisted aggregation remains OPEN.

Fix a good first prime \(p\), an exact nonzero scalar level \(t\), and the cleaned first-prime chord rows
\[
\mathcal R_g
=
\{i=(x,y):P(x)-P(y)\equiv g\pmod p\},
\qquad N_g=|\mathcal R_g|.
\]

For \(i=(x,y)\) and \(k=(z,w)\) in the same row, the conditional output edge is
\[
e(i,k)=(U,V),
\qquad
U=(x,w),\quad V=(y,z),
\]
with positive atom
\[
\lambda_{i,k}=\frac1{n^2N_g}.
\]
Restrict to the exact translation
\[
[P(x)-P(y)]-[P(z)-P(w)]=t
\]
and to any subsequent admissible deletions.

## 1. One score row is a scaled partial permutation

Fix \(g\).

Because the first-prime root core has injective \(P\)-values modulo \(p\), a first endpoint \(x\) and the row \(g\) determine at most one actual \(y\):
\[
P(y)\equiv P(x)-g\pmod p.
\]
Similarly a second endpoint \(w\) and \(g\) determine at most one actual \(z\):
\[
P(z)\equiv P(w)+g\pmod p.
\]

Therefore the outer pair
\[
U=(x,w)
\]
determines at most one edge of the \(g\)-row.  The same argument with \(V=(y,z)\) shows that the inner pair also determines at most one edge.

Thus the row-restricted edge matrix
\[
\Lambda_{g,t}
\]
is exactly
\[
\boxed{
\Lambda_{g,t}
=
\frac1{n^2N_g}P_{g,t},
}
\tag{1}
\]
where \(P_{g,t}\) is a partial permutation matrix.

If
\[
C_g(t)
=
\#\{(i,k)\in\mathcal R_g^2:s_i-s_k=t\}
\]
is the number of retained row outputs, then
\[
\boxed{
\|\Lambda_{g,t}\|_{\rm op}
=
\frac1{n^2N_g}
}
\tag{2}
\]
when nonempty,
\[
\boxed{
\|\Lambda_{g,t}\|_{\rm HS}^2
=
\frac{C_g(t)}{n^4N_g^2},
}
\tag{3}
\]
and
\[
\boxed{
\|\Lambda_{g,t}\|_{S_1}
=
\frac{C_g(t)}{n^2N_g}.
}
\tag{4}
\]

The last quantity is exactly the positive row contribution to \(W_p(t)\).

## 2. The full exact-level matrix has subpower degree

Let
\[
\Lambda_{p,t}
=
\sum_g\Lambda_{g,t}.
\]

Fix one outer physical pair
\[
U=(x,w).
\]
Every incident inner pair \(V=(y,z)\) must satisfy the exact two-value equation
\[
P(y)+P(z)
=
P(x)+P(w)-t.
\tag{5}
\]
The positive-domain cubic two-sum theorem gives
\[
\#\{(y,z)\in A^2:(5)\}
\ll_{P,\eta}M^\eta.
\tag{6}
\]
Hence every outer vertex has only \(M^\eta\) possible incident marked edges, independently of how many score rows \(g\) are used.

The same argument with outer/inner reversed gives the same bound for every column.

Since every conditional atom satisfies
\[
\lambda_e\le n^{-2},
\]
the absolute weighted row and column sums obey
\[
\boxed{
\sup_U\sum_V|\Lambda_{p,t}(U,V)|
+
\sup_V\sum_U|\Lambda_{p,t}(U,V)|
\ll
M^\eta n^{-2}.
}
\tag{7}
\]

Schur's test therefore gives
\[
\boxed{
\|\Lambda_{p,t}\|_{\rm op}
\ll_{P,\eta}
M^\eta n^{-2}.
}
\tag{8}
\]

This estimate uses the exact integer scalar level \(t\), not merely the first-prime congruence.

## 3. Schatten bookkeeping

The row decomposition also gives
\[
\boxed{
\sum_g\|\Lambda_{g,t}\|_{S_1}
=
W_p(t).
}
\tag{9}
\]
By the triangle inequality,
\[
\|\Lambda_{p,t}\|_{S_1}
\le W_p(t).
\tag{10}
\]

Likewise
\[
\|\Lambda_{p,t}\|_{\rm HS}^2
\le
\sum_e\lambda_e^2
\le
n^{-2}W_p(t),
\tag{11}
\]
where the first inequality simply groups the actual distinct edge entries and the second uses \(\lambda_e\le n^{-2}\).

Thus the true conditional edge matrix has simultaneously
\[
\boxed{
\|\Lambda\|_{\rm op}\ll M^\eta n^{-2},\qquad
\|\Lambda\|_{\rm HS}^2\le n^{-2}W_p(t),\qquad
\|\Lambda\|_{S_1}\le W_p(t).
}
\tag{12}
\]

## 4. Interpretation

The nonseparable outer/inner weight coupling is highly structured:

- inside each first-prime score row: a scaled partial permutation;
- globally at one exact level: subpower physical degree;
- operator norm: \(M^{o(1)}n^{-2}\).

Therefore the remaining signed obstruction is not a large norm of the conditional edge matrix itself.

The only place where a power can still be lost is when the multiplicative-character switching operators are summed over many exact switching frequencies.  Any successor should keep (12) and the weighted switching-frequency \(L^4\) theorem simultaneously; replacing \(\Lambda\) by an arbitrary matrix would discard real structure.
