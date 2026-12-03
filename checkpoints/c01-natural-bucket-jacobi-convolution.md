# C01 checkpoint 23 — exact natural buckets recover the complete \(k\)-difference Jacobi convolution

**Status: PROVED blockwise signed operator across all exact outer shifts. Scalar eighth remains OPEN.**

The latest \(\beta=0\) reduction uses the quadratic Jacobi factor
\[
\chi_p(W_\square),
\qquad
W_\square=\frac94(y^2-z^2),
\]
with
\[
y=\Delta k,
\qquad
z=\Delta\Tau.
\]

For the quadratic character, the constant \(9/4\) is a nonzero square, so
the phase is exactly
\[
\chi_p(y^2-z^2).
\]

Checkpoint 23 observes that after fixing the **endpoint natural-coordinate
buckets**
\[
(\Sigma_0,\Tau_0)
\quad\longrightarrow\quad
(\Sigma_1,\Tau_1),
\tag{1}
\]
the troublesome exact outer-score shift
\[
\tau=\Delta C_+
\]
disappears completely from the signed kernel.

Indeed
\[
z=\Tau_1-\Tau_0
\]
is fixed and
\[
y=k_1-k_0.
\]
Hence the full block kernel is the complete difference kernel
\[
\boxed{
K_z(k_1-k_0)
=
\chi_p\!\left((k_1-k_0)^2-z^2\right).
}
\tag{2}
\]

On the non-square-neutral branch
\[
z\not\equiv0\pmod p,
\]
this kernel has complete Fourier norm
\[
O(\sqrt p).
\]

If both endpoint buckets have
\[
\Sigma_0\ne0,\qquad \Sigma_1\ne0,
\]
the pushforward from physical records to \(k\bmod p\) has only
\(M^{o(1)}\) multiplicity.  Consequently the **physical completed block**
has operator norm
\[
\boxed{
M^{o(1)}\sqrt p
=
n^{1+o(1)}
}
\tag{3}
\]
at the critical first-prime scale.

This estimate already sums **all exact outer shifts \(\tau\)** inside the
block.  Thus the \(\beta=0\) aggregation obstruction is not intrinsically
an all-\(\tau\) problem; after the correct coarse endpoint decomposition it
is reduced to block-to-block aggregation in \((\Sigma,\Tau)\), plus the
known square-neutral / zero-\(\Sigma\) exceptional lanes.

---

## 1. Natural-coordinate record buckets

Fix:

- one good first prime \(p\);
- one exact nonzero scalar record level \(D\);
- all standard one-record cleanups/assigned-prime restrictions.

For exact integers
\[
S,T,
\]
define the record bucket
\[
\mathcal R_{S,T}
=
\left\{
q:
D(q)=D,\ 
\Sigma(q)=S,\ 
\Tau(q)=T
\right\}.
\tag{4}
\]

All additional one-record restrictions may be imposed inside this set;
they only remove rows/columns from the operator below.

Take two buckets
\[
\mathcal R_{S_0,T_0},
\qquad
\mathcal R_{S_1,T_1}.
\]
Every pair between them has the same exact shifts
\[
u=S_1-S_0,
\qquad
z=T_1-T_0.
\tag{5}
\]

No exact outer-score shift is fixed.

---

## 2. The \(\beta=0\) Jacobi phase is a pure \(k\)-difference kernel

For records
\[
q_i\in\mathcal R_{S_i,T_i}
\]
write
\[
k_i=k(q_i).
\]

The integrator identity gives
\[
W_\square
=
\frac94
\left[
(k_1-k_0)^2-(T_1-T_0)^2
\right].
\]

Since \(9/4\) is a square modulo every retained odd prime,
\[
\boxed{
\chi_p(W_\square)
=
\chi_p\!\left(
(k_1-k_0)^2-z^2
\right).
}
\tag{6}
\]

Thus, after the endpoint buckets are fixed, the signed factor depends on
the two records only through the residue difference
\[
k_1-k_0\pmod p.
\]

The exact shift
\[
\tau=C_+(q_1)-C_+(q_0)
\]
is allowed to range freely.

---

## 3. Complete \(k\)-difference spectrum

Assume
\[
z\not\equiv0\pmod p.
\]

Put
\[
K_z(d)=\chi_p(d^2-z^2).
\tag{7}
\]

For additive frequency \(\xi\in\mathbf F_p\),
\[
\widehat K_z(\xi)
=
\sum_{d\in\mathbf F_p}
\chi_p(d^2-z^2)e_p(\xi d).
\tag{8}
\]

For \(\xi=0\),
\[
\sum_d\chi_p(d^2-z^2)=-1.
\]

For \(\xi\ne0\), this is a bounded-conductor mixed multiplicative/additive
character sum for the nonsquare quadratic polynomial
\[
d^2-z^2.
\]
The standard Weil bound gives
\[
\boxed{
|\widehat K_z(\xi)|
\ll\sqrt p.
}
\tag{9}
\]

Therefore the complete convolution
\[
(T_zf)(r)
=
\sum_{s\in\mathbf F_p}
K_z(s-r)f(s)
\]
satisfies
\[
\boxed{
\|T_z\|_{2\to2}\ll\sqrt p.
}
\tag{10}
\]

---

## 4. Physical multiplicity at fixed \(k\bmod p\)

Now fix one bucket
\[
\mathcal R_{S,T}
\]
with
\[
S\ne0.
\]

Fix one residue
\[
\bar k\in\mathbf F_p.
\]

The exact level identity
\[
8D
=
-h^3-3hS^2+6hT+6kS+8\kappa h
\tag{11}
\]
reduced modulo \(p\) is a cubic equation for
\[
\bar h=h\bmod p
\]
once
\[
\bar k
\]
is fixed.

Hence
\[
\boxed{
\#\{\bar h\}\le3.
}
\tag{12}
\]

Every physical \(h\) has height \(O(M)\), while the critical first prime
satisfies
\[
M/p=n^{o(1)}.
\]
Therefore one residue \(\bar h\) has at most
\[
M^{o(1)}
\]
physical exact lifts.

For every exact \(h\), equation (11) determines the exact integer \(k\)
uniquely because
\[
S\ne0.
\]

Finally one exact natural quadruple
\[
(S,h,T,k)
\]
has at most four physical record lifts.

Thus
\[
\boxed{
\max_{\bar k\in\mathbf F_p}
\#\{
q\in\mathcal R_{S,T}:
k(q)\equiv\bar k\pmod p
\}
\le M^{o(1)}.
}
\tag{13}
\]

This is exactly the replication bound needed to push physical coefficients
onto the \(k\bmod p\) line.

---

## 5. Pushforward of physical coefficients

Let
\[
a_q
\]
be arbitrary complex coefficients on
\[
\mathcal R_{S,T}.
\]

Define
\[
A(\bar k)
=
\sum_{\substack{q\in\mathcal R_{S,T}\\
k(q)\equiv\bar k\ (p)}}
a_q.
\tag{14}
\]

By (13) and Cauchy,
\[
\boxed{
\|A\|_2^2
\le
M^{o(1)}
\sum_{q\in\mathcal R_{S,T}}|a_q|^2.
}
\tag{15}
\]

This remains true after any one-record restriction such as

- assigned first prime;
- fixed scalar level;
- row cleanup;
- canonical single-label cleanup;
- generic one-record B03/B04 chart.

Those are row/column restrictions before the pushforward.

---

## 6. Physical completed block operator

Take coefficient vectors
\[
a_q\quad(q\in\mathcal R_{S_0,T_0}),
\qquad
b_q\quad(q\in\mathcal R_{S_1,T_1}),
\]
with
\[
S_0S_1\ne0
\]
and
\[
z=T_1-T_0\not\equiv0\pmod p.
\]

The **completed** signed Jacobi block is
\[
\mathcal B
=
\sum_{q_0,q_1}
a_{q_0}\overline{b_{q_1}}\,
\chi_p\!\left((k_1-k_0)^2-z^2\right).
\tag{16}
\]

Push both coefficient vectors to \(k\bmod p\).
Then
\[
\mathcal B
=
\langle T_zA,B\rangle.
\]

Using (10) and (15),
\[
\boxed{
|\mathcal B|
\ll
M^{o(1)}\sqrt p\,
\|a\|_2\|b\|_2.
}
\tag{17}
\]

At
\[
p=n^{2+o(1)},
\]
\[
\boxed{
|\mathcal B|
\ll
n^{1+o(1)}
\|a\|_2\|b\|_2.
}
\tag{18}
\]

This is the exact square-root Jacobi gain at the physical-record level.

No exact \(\tau\) decomposition has been used.

---

## 7. Endpoint-disjointness and other pairwise deletions

The actual scalar residual removes pairwise bad sectors such as repeated
physical roots.

Those are not row/column restrictions and therefore cannot simply be
deleted from a signed convolution matrix while preserving (17).

However the global program already pays these pairwise sectors separately
by the shared-root / endpoint-alias estimates.

Hence on the cleaned endpoint-disjoint residual one may write
\[
\text{clean block}
=
\text{completed block}
-
\text{paid bad-pair block}.
\]

Equation (17) controls the completed block; the existing A01/A05 cleanup
controls the subtraction.

This is the correct way to use the complete convolution without invoking a
false “entrywise mask cannot increase norm” statement.

---

## 8. Exceptional lanes

The proof isolates exactly two new coarse exceptions.

### A. Square-neutral target shift

If
\[
z\equiv0\pmod p,
\]
then
\[
K_z(d)=\chi_p(d^2)
\]
is \(1\) away from \(d=0\), so no square-root character cancellation is
available.

This is the quadratic square-neutral branch already isolated and treated
by the latest A05/integrator work.

### B. Zero-\(\Sigma\) endpoint bucket

If
\[
S=0,
\]
the exact level identity (11) no longer solves \(k\) from \(h\), and the
pushforward multiplicity (13) does not follow.

On the live
\[
u=\Delta\Sigma\ne0
\]
branch, at most one of the two endpoint buckets can have \(\Sigma=0\).

So the remaining new exceptional geometry is one-sided and lies on a
single exact-\(\Sigma\) hyperplane.

---

## 9. What aggregation remains

Checkpoint 23 proves that the previously feared all-\(\tau\) aggregation
is already harmless **inside one exact natural-bucket pair**.

What remains is the block matrix indexed by
\[
(S,T).
\]

A source bucket may interact with many target buckets
\[
(S+u,T+z).
\]
The signed estimate (17) is blockwise; summing the block norms by triangle
would reintroduce an incidence-copy factor.

Therefore the residual is now more precisely:

\[
\boxed{
\text{coarse }(\Sigma,\Tau)\text{-bucket aggregation}
}
\]
together with the one-sided \(S=0\) and square-neutral \(z\equiv0\) lanes.

This is strictly smaller than “aggregation over exact outer shifts
\(\tau\)”.

---

## 10. Highest-value successor

Do not return to fixed-\(\tau\) estimates inside a natural bucket.

The next question is whether the existing A02/A05 Fourier variables make
the block indices
\[
(\Sigma,\Tau)
\]
orthogonal or bounded-degree:

1. if the three-code Fourier/Mellin transform already direct-sums exact
   \(\Sigma,\Tau\) buckets, (17) can be square-summed without loss;
2. otherwise quantify the source-to-target bucket incidence degree and
   combine it with C02's broad exact-code cuts;
3. separately close the one-sided
   \[
   \Sigma=0
   \]
   hyperplane using the exact outer-score quartic from checkpoint 21.

No global STATUS.md or HANDOFF.md edit is made.
