# A01 — determinant off-diagonal cleaning

Status: **PROVED.**  The unrestricted scalar eighth remains OPEN.

From
[a01-determinant-norm-primitive-conductor.md](a01-determinant-norm-primitive-conductor.md),
every nondegenerate exact determinant fibre satisfies
\[
m(t,\Delta)\ll_{P,\eta}M^\eta.
\tag{1}
\]
On the retained first-prime family the exceptional values
\(\Delta=\pm t\) do not occur, because \(p\mid t\) and
\(p\nmid\Delta\).

The usual divisor bookkeeping therefore gives determinant analogues of
the already-used resultant cuts.

## 1. Equal determinant

For any marked block family \(Q\),
\[
\boxed{
\sum_{t,\Delta}m(t,\Delta)^2
\ll_{P,\eta}M^\eta |Q|
\le M^\eta n^4.
}
\tag{2}
\]
Thus the exact determinant diagonal is below the target scale.

## 2. Prescribed determinant differences

Let \(S_t\subset\mathbb Z\) be an arbitrary set of at most \(K\)
integers, allowed to depend on the scalar level \(t\).  The number of
ordered pairs of blocks at the same scalar level with
\[
\Delta'-\Delta\in S_t
\]
is
\[
\boxed{
O_{P,\eta}(K M^\eta n^4).
}
\tag{3}
\]
Indeed fix the first block.  There are at most \(K\) candidate exact
determinants for the partner, and each \((t,\Delta')\)-fibre is
\(M^{o(1)}\).

In particular all pairs with
\[
|\Delta-\Delta'|\le K
\]
have this cost.

## 3. Small reduced determinant ratio

The pairs satisfying
\[
\frac{\min(|\Delta|,|\Delta'|)}
     {\gcd(|\Delta|,|\Delta'|)}
\le K
\tag{4}
\]
also have cost
\[
\boxed{
O_{P,\eta}(K M^\eta n^4).
}
\tag{5}
\]
After interchanging the two blocks, write
\[
|\Delta'|=g d,\qquad
g\mid|\Delta|,\qquad 1\le d\le K.
\]
For fixed \(\Delta\) this gives only
\(O(K\tau(|\Delta|))=K M^{o(1)}\) signed possibilities for
\(\Delta'\), and (1) finishes the count.

## 4. Cleaning a hypothetical fixed-power excess

Suppose a scalar collision contribution is of size
\[
n^{5+\delta}
\]
up to subpower factors.  Take
\[
K=n^{1+\delta/2}.
\]
Then (2)--(5) are
\[
n^{5+\delta/2+o(1)}
=
o(n^{5+\delta}).
\]
After deleting a negligible fraction of such an excess one may impose
simultaneously
\[
\boxed{
|\Delta-\Delta'|
>
n^{1+\delta/2-o(1)}
}
\tag{6}
\]
and
\[
\boxed{
\frac{\min(|\Delta|,|\Delta'|)}
     {\gcd(|\Delta|,|\Delta'|)}
>
n^{1+\delta/2-o(1)}.
}
\tag{7}
\]

Together with the first-prime trimming, the surviving pair of blocks can
also be taken to satisfy
\[
p\mid t,\qquad p\nmid\Delta\Delta'
\]
for a common first-prime choice after the bounded divisor menu on one
heavy level is pigeonholed.

## 5. Meaning for A01

The slope determinant is now not merely nonzero.  In any genuine
fixed-power excess its relevant off-diagonal can be assumed to consist
of determinant values that are:

- exact-fibre divisor-thin;
- additively well separated;
- not related by a small reduced ratio;
- coprime to the retained large first prime.

Therefore any remaining signed-dispersion obstruction must be a genuinely
broad determinant configuration, rather than repeated or
near-commensurate slopes.
