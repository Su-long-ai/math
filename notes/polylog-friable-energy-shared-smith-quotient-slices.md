# Shared Smith filters on the whole translated rank-three fibre

19 December 2026 UTC. **Local estimates, not general coverage of the
balanced rank-three moment.** Work with the same genuine strict
cross-coprime balanced words and frozen stock as in
[the translated Plücker slice bound](polylog-friable-energy-affine-plucker-content-slices.md).
No new pointwise bound for arbitrary pure common content is asserted.

## 1. Actual quotient and a whole-plane baseline

Write \(H=N^2\), and fix the actual ordered label vector
\(A=(a_1,a_2,a_3,a_4)\), \(N\le a_i\le yN\). Its signed primitive
normal is \(c=(a_1,-a_2,-a_3,a_4)\) and
\(\Lambda=c^\perp\cap\mathbb Z^4\). The cofactor rows belong to the
actual stock inside \([1,N]^4\). Each row and the normal are primitive
because a common divisor would divide all four physical roots.
For distinct rows \(u,v\) define
\[
 b=b_{uv}=\gcd_{i<j}|u_i v_j-u_j v_i|,\qquad
 P=\mathbb Q\{u,v\}\cap\mathbb Z^4,\qquad
 B=\max_{i<j}|u_i v_j-u_j v_i|/b.
\]
Distinct cofactor rows are independent. If \(w\) is a third
independent row, use \(b_{uw}\) likewise and write \(g_3\)
for the gcd of the actual three-by-three minors. For a fixed true
positive divisor \(d\mid b\), keep only \(d\mid b_{uw}\).

Extend \(u\) to a basis \(u,p\) of the saturated \(P\), then to a
basis \(u,p,z\) of \(\Lambda\), and finally to a unimodular basis of
\(\mathbb Z^4\). In this basis the last two coordinates of a row in
\(\Lambda\) have gcd equal to the content of its wedge with \(u\).
Thus the retained rows are exactly the applicable genuine rows
in \(\Gamma_d=\mathbb Zu+d\Lambda\). In particular if
\(d\mid b_{uv}\) and \(d\mid b_{uw}\), then \(d\mid b_{vw}\)
and \(d^2\mid g_3\). The latter is divisibility, not a formula
for the remaining content.

The orthogonal projection \(\Pi\) of \(\Lambda\) off its primitive
vector \(u\) is a two-dimensional lattice of determinant
\(\|c\|/\|u\|\). Here \(\det\Lambda=\|c\|\) since \(c\) is
primitive. If a retained rank-three \(w\) exists, the projections
of \(v,w\) divided by \(d\) are two independent vectors of \(\Pi\)
of norm \(O(N/d)\). Successive minima therefore give
\(O((N/d)^2\|u\|/\|c\|)\) possible projections after division by \(d\):
the second minimum is at most \(O(N/d)\), so the lower-rank terms
in the disk count are absorbed. Each projection lifts to at most
\(O(1+N/\|u\|)\) physical points, since the kernel steps by the
primitive \(u\). With \(\|c\|\gg N\) and \(\|u\|\ll N\), the
number of rank-three third rows is at most
\[
                              O(N^2/d^2).                        \tag{1}
\]
If no rank-three row exists the claim is empty. A rank-two row alone
is not used to assert the second minimum. No lower height constraint
on \(u\) is needed.

## 2. Index times pitch: all quotient heights at once

The saturated plane with its additional congruence has lattice
\[
          P\cap\Gamma_d=\mathbb Zu+\mathbb Z(dp).
\]
Its index in \(P\) is exactly \(d\), and it contains the **same**
genuine independent \(u,v\). Projection to the same pair of
coordinates that realizes the maximal primitive Plücker coordinate
of \(P\) now gives a lattice of index \(dB\) with two independent
\(O(N)\) vectors. Therefore each actual affine plane slice of
\(\Gamma_d\) has at most
\[
                     N^{o(1)}(1+N^2/(dB))^{7/17}                 \tag{2}
\]
genuine cofactor rows by the previous translated slice lemma. This
holds also if its actual smooth points happen to be collinear:
the short independent vectors are seeds in the underlying lattice,
not a property required of the affine slice.

The orthogonal pitch of \(\Lambda/P\) is
\(\det\Lambda/\det P\gg N/B\). A retained row has quotient
coordinate \(s=dt\) in the \(z\) direction and
\[
                  0<|t|\ll B/d,\qquad g_3=b d|t|                \tag{3}
\]
when it has rank three. The last formula is the exact signed
quotient formula in the earlier note; in particular \(t\) can
still have a large rough part. Equations (2) and (3) bound **all**
rank-three third rows for this \(d\), without a small-menu assumption,
by
\[
  N^{o(1)}
  \min\left\{\frac{N^2}{d^2},\
     (1+B/d)(1+N^2/(dB))^{7/17}\right\}.                           \tag{4}
\]
A nonempty rank-three branch forces \(d\ll B\), by (3);
\(dB\ll N^2\) follows from the true \(u,v\) (also from
\(d\mid b\) and \(bB\ll N^2\)). At fixed exponents
\(d=N^{\kappa+o(1)}, B=N^{\xi+o(1)}\) respecting these conditions,
the second exponent in (4) is
\[
                         (14+10\xi-24\kappa)/17 .                 \tag{5}
\]
The true index and true pitch must both use the same \(d\).
In particular it would be incorrect just to multiply the former
index-\(B\) slice cap by an independent wide menu for \(s\).

If a covered row may choose \(d\) itself, enumerate only divisors
of the already fixed nonzero \(b_{uv}\le O(N^2)\); this is
\(N^{o(1)}\), once. Per actual label of degree \(R_A\ge N^\theta\),
a uniformly smaller exponent than \(\theta\) in (4) gives a
power-small proportion of its genuine third factorial moment
after summing the at most \(R_A^2\) ordered anchors.
The baseline (1) gives this for \(\kappa>1-\theta/2\).
For example, at \(\theta=1/6-.005\), the true combined range
\((\kappa,\xi)=(.84,.86)\) has exponent \(.143529\ldots<\theta\)
in (5), while (1) gives exponent \(.32\). This is a sufficient
range, not a claim that the true large moment lands there.

## 3. Two divisor cuts on the remaining actual quotient

Both improvements below count only nonzero \(t\) in (3) and
leave the affine lattice in (2) unchanged. For any genuine
\(q\mid t\) the number of nonzero quotient heights is at most
\(2\lfloor C B/(dq)\rfloor\); when that number is zero the branch
is empty. In particular no positive zero slice is inserted by
using a ceiling.

* If the actual full \(y\)-smooth part of \(|t|\) is at least
  \(Q\), take its first smooth prefix \(q\in[Q,yQ]\).
  Sum over the true smooth menu of size \(Q^{1/3}N^{o(1)}\).
  This multiplies the slice bound in (4) by \(Q^{-2/3+o(1)}\)
  at fixed-power \(Q\). There is no assertion \(q\mid b\) or
  \(q\mid d\).
* If \(\gcd(|t|,|Z|)\ge Q\) for a nonzero polynomial-height
  integer \(Z\) already fixed from the actual anchor data,
  enumerate its divisors \(q\ge Q\) instead. This multiplies
  the slice bound by \(Q^{-1}N^{o(1)}\), without smoothness of
  \(q\). For example \(Z=B\). This is not a free union over
  integers \(Z\) reselected after seeing the third row.

Both ranges require \(Q\ll B/d\) to be nonempty.
For the first cut \((\kappa,\xi,\log_N Q)=(.78,1.15,.365)\)
gives \(.155490\ldots<1/6-.005\).
For the second cut even \(d=1,\ \xi=1.8,\ \log_N Q=1.73\)
would give \(.152352\ldots\) on its actual overlap condition.
Neither condition is forced, and in particular a rough quotient
whose large divisors miss the fixed anchor data is not paid.

For a finite exact check at \(H=3600,\ N=60,\ y=23\), the ascending
greedy factors give \(A=(64,76,75,75)\) on the actual cofactor rows
\((32,23,5,1),(32,23,11,7),(46,19,25,5)\).
The genuine gaps are \(300,300,1500\), all three words are strict
cross-coprime, and all three pair contents are \(6\).
Using the first pair gives \(B=32,d=6\); the three-row content
is \(36=6\cdot6\cdot1\). This checks the distinction between the
projective \(d\) and the true quotient \(t\); it is not evidence
that the asymptotic fitting conditions hold on most words.

Conversely at the same \(H,N,y\) there are actual strict words
with \(A=(64,64,147,81)\) and rows
\((40,25,17,19),(55,34,13,7),(26,2,11,1)\).
Their physical gaps are \(960,1344,1536\); all three pair
contents are \(1\), their \(B\)'s are \(765,570,774\),
and \(g_3=73\) is rough and coprime to each of those \(B\)'s.
This finite check prevents treating rough residual content or
lack of overlap with the chosen primitive Plücker coordinate
as an algebraic impossibility. It is not an asymptotic counterexample.

In general, distinct projective pair contents need not share a
large \(d\). Primes at which the three rows have rank two but
each pair remains independent can enter \(g_3\) without entering
any pair content. No argument here covers the resulting wide
residual quotient or forces either of the two divisor cuts.
