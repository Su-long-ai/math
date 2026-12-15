# Simultaneous reciprocal strips and a same-prime affine reading

2026-12-15 UTC · **Proved conditional receivers for literal auxiliary readings, not the energy bound.**
All stock roots below are positive integers at most \(X\) with
\(P^+(x)\le y=(\log X)^{3/2}\). A reading is an arc for an actual
modular residue; its center is not assumed to come from the main problem.

## 1. Independent-modulus reciprocal strips

Fix a constant number of pairwise coprime polynomial-height moduli \(q_i\)
and units \(b_i\bmod q_i\). For each \(i\) prescribe a cyclic interval
\(I_i\) of \(R_i\ge1\) consecutive residues modulo \(q_i\), with \(R_i\le q_i\).
Set \(T_i=q_i/R_i\) and
\[
    G=\max_{\varnothing\ne J}
          \left(\prod_{i\in J}T_i\right)^{1/(|J|+1)}.
\]
The number of simultaneous true smooth roots with
\(b_i x^{-1}\bmod q_i\in I_i\) for all \(i\) is
\[
                      \ll X^{o(1)}(1+X/G)^{1/3}.                \tag{1}
\]
All allowed \(x\) are units at the given moduli; this is automatic
for ordinary primes exceeding the genuine smoothness cutoff.
The unit restriction also applies to \(b_i\).

To prove (1), keep a subset attaining the maximum, of size \(m\).
It may be chosen with every \(T_i\ge G\): for a subset of
size at least two, removing a member of \(T_i<G\) increases the
objective, and the one-member case is automatic. Fix a sufficiently
small constant \(c=c(m)>0\) and \(V=c\min(X,G)\); for bounded \(V\)
the claim follows from the ordinary smooth stock bound. For every
actual root choose a true smooth divisor \(v\in[V/y,V]\) by
greedy prime prefixes if \(x\ge V\), or take \(v=x\) if \(x<V\).
The complementary \(d=x/v\) has at most
\(X^{o(1)}(1+X/V)^{1/3}\) possibilities, by the fixed-cutoff Rankin bound.
It is enough to pay every fixed unit \(d\) by \(X^{o(1)}\).

Write \(I_i=r_{0i}+[0,R_i)\bmod q_i\), \(C_i=b_i d^{-1}\bmod q_i\) in
\([0,q_i)\), and use the integer coordinate
\[
          t_i=((r_{0i}+r_i)v-C_i)/q_i,\qquad 0\le r_i<R_i .
\]
After subtracting the fixed real affine function
\((r_{0i}v-C_i)/q_i\), this coordinate has width at most
\(W_i=V/T_i\). The determinant of any \(m+1\) integer difference
vectors in \((v,t_1,\ldots,t_m)\) is therefore at most
\(O_m(V\prod_iW_i)<1\): the column shear has determinant one,
and the last bound follows from \(\prod_iT_i=G^{m+1}\).
Hence the affine rank is \(k\le m\). A constant \(v\) is already paid;
otherwise choose \(k\) independent coordinate columns including
\(v\), then adjoin one unused \(t\) column. For \(k\) independent
integer differences, take signed minors in this projection.
They give a nonzero integer normal and an exact plane
\[
                   A v+\sum_{i\in J} B_i t_i=C_0
\]
with at least one \(B_i\ne0\): the coefficient of the additional
dependent column is a nonzero determinant. Each such coefficient is
\(O_m(V\prod_{j\in J\setminus\{i\}}W_j)\), by the same shear on the
minor containing the \(v\) column. In particular
\(|B_i|<q_i\), since \(W_j\le c\) and \(V\le cG\le c q_i\).
With \(Q_J=\prod_{i\in J}q_i\), every observed \(v\) divides the
fixed integer
\[
                   C_0Q_J+\sum_{i\in J}B_i C_i Q_J/q_i .
\]
At a chosen nonzero \(B_i\), this integer is nonzero modulo \(q_i\)
by pairwise coprimality and the unit \(C_i\); a prime modulus is
not needed. Its height is polynomial in \(X\) for fixed \(m\).
The divisor bound proves the claim. All integer points in this
argument arise from the same cofactor \(v\), not from independent
root choices at the moduli.

In particular if \(q_i=p_i^2\), with distinct \(p_i\asymp P\) and
\(R_i\asymp P\), the \(m\)-reading bound is
\(X^{o(1)}(1+X/P^{m/(m+1)})^{1/3}\).
For \(P=X^{1/3+o(1)}\) this is \(P^{5/6+o(1)}\) for one reading and
\(P^{7/9+o(1)}\) for two.

## 2. A product interval of actual reciprocal frequencies

For \(1\le K\le\min_i q_i\), write
\[
   S(\mathbf{k})=\sum_{x\in A} w_x
                   e\!\left(\sum_{i=1}^m k_i b_i x^{-1}/q_i\right)
\]
with arbitrary complex weights on the genuine unit stock.
On any product of \(m\) integer frequency intervals each of
length at most \(K\),
\[
 \frac{1}{K^m}\sum_{\mathbf k\ {\rm in\ the\ product}}|S(\mathbf k)|^2
 \ll X^{o(1)}
 \left(1+X^{1/3}K^{-m/(3(m+1))}\right)\sum_{x\in A}|w_x|^2 .       \tag{2}
\]
A real archimedean phase can be included unchanged in \(w_x\).

Center each frequency interval and majorize its indicator by
a constant multiple of a translated triangular Fejér weight of
size \(2K\). The absolute normalized Gram entry for \(x,z\)
is then at most a constant (depending on \(m\)) times
\(\prod_i(1+K\|b_i(x^{-1}-z^{-1})/q_i\|)^{-2}\).
For each \(x\), split the other roots by the dyadic size \(2^j\) of
the maximum of the \(m\) scaled distances, beginning with the unit
box. Bound the kernel by \(O_m(2^{-2j})\), and apply (1) to the same
\(z\) on all the resulting centered arcs of length
\(O(1+q_i2^j/K)\), truncated at the modulus when necessary.
The resulting row sums are bounded by the right-hand factor
in (2), since \(m/(3(m+1))<2\). For shifted frequency intervals
the Gram also carries unit complex factors, which do not affect
this row estimate. Finally use \(2|w_xw_z|\le |w_x|^2+|w_z|^2\).
This controls a genuine Cartesian frequency packet, not a collection
of separately chosen one-coordinate high amplitudes.

## 3. Two readings, and an arbitrary graph of readings, at the same prime

If \(q=p^2\) and all slopes are \(a_0+pc\) for a fixed unit \(a_0\)
and distinct bottom classes \(c\bmod p\), write
\(a_0/x\bmod p^2=u_x+p v_x\), where \(0\le u_x,v_x<p\), and
\(j_x=x^{-1}\bmod p\). The top digit of the actual \(c\)-reading is
\[
                            v_x+cj_x\bmod p .
\]
An arc of at most \(p\) consecutive residues uses at most two
possible top digits, including a possible cyclic wrap. Hence any
two different \(c\)'s, with any prescribed such arcs, give at most
four allowable \((j_x,v_x)\), and therefore at most four actual
residue classes \(x\bmod p^2\). The genuine AP cap gives
\(X^{o(1)}(1+X/p^2)^{1/3}\) true roots in all four.

For an arbitrary bank of \(C\ge1\) actual \(c\)'s, prescribe one
arc of length at most \(p\) for each \(c\), without any regularity
on the centers. This gives at most \(2C\) graph points
\((c,\text{top digit})\). Each legitimate root gives the line
\(v_x+c j_x\); let \(\rho_\ell\) be the number of actual roots
giving that line and \(M_2=\sum_\ell\rho_\ell^2\).
Writing \(m_\ell\) for its number of graph incidences and
\(I=\sum_\ell \rho_\ell m_\ell\), we have
\[
                        I\ll M_2+C\sqrt{M_2}.
\]
Indeed, on the occupied lines \(\sum m_\ell\le I\), while
\(\sum m_\ell(m_\ell-1)\le (2C)^2\) because two distinct
graph points lie on at most one such nonvertical line.
Cauchy gives \(I^2\le M_2(I+4C^2)\), and actual root hits
are no more numerous than these top-digit incidences.
For a fixed stock of size \(N\), average over ordinary primes
\(p\asymp P\). The map from the unit \(x\bmod p^2\) to its line
is injective, and each true nonzero difference of polynomial
height is divisible by \(p^2\) for \(O(1)\) such primes when
\(P=X^\alpha\) with fixed \(\alpha>0\). Thus
\(\mathbb E_p M_2\le N+X^{o(1)}N^2/P\); at \(P\asymp N\)
almost every such prime has \(M_2\le NX^{o(1)}\).
The average over the actual \(c\)'s is then
\(X^{o(1)}(\sqrt N+N/C)\), even for arbitrary center graphs.


### A near-full center graph saves a fixed power

Suppose \(P=X^{1/3+o(1)}\), \(C=p^{1-o(1)}\) and the typical
\(M_2\le p^{1+o(1)}\) just obtained. A dyadic line weight level
\(w\) has \(L_0\) lines with \(w^2L_0\le p^{1+o(1)}\).
Also \(w\le p^{1/3+o(1)}\) by the genuine AP cap.
[Stevens–de Zeeuw, Theorem 3](https://arxiv.org/abs/1609.06284)
gives \(O(n^{22/15})\) incidences for \(n\) points and \(n\)
lines over \(\mathbb F_p\) when \(n^{11}\ll p^{15}\).
Apply it in equal-size blocks after padding a last smaller block;
the used \(n\) are at most \(p^{1+o(1)}\), so the hypothesis holds.
If \(L_0\le C\), chunk the at most \(2C\) points into size
\(L_0\), giving weighted average at most
\(p^{1/2+o(1)}L_0^{-1/30}\).
If \(L_0\ge C\), chunk the lines into size \(C\) and split the
points into at most two such blocks, giving
\(p^{1/2+o(1)}\sqrt{L_0}\,C^{-8/15}\le p^{7/15+o(1)}\).
In the first case \(L_0\le p^{5/31}\) is already paid by the
trivial level bound \(wL_0\le p^{1/2-1/186+o(1)}\);
above that \(p^{1/2}L_0^{-1/30}\) gives the same saving.
After dyadic summation the average number of accepted roots
per actual \(c\) is at most \(p^{1/2-1/186+o(1)}\), with
no smoothness or polynomial assumption on the center graph.

## What is not supplied

(a) An original signed fourth moment large at one real phase
does not imply simultaneous reciprocal arc readings for the
same literal roots or a thick Cartesian frequency packet.
(b) Different mates chosen after receiving different moduli
do not meet (1) or (2). (c) The same-prime top-digit estimate
uses the prescribed common lower slope, not arbitrary
prime-square coefficients. No transference to the outstanding
unconditional energy estimate is claimed.
