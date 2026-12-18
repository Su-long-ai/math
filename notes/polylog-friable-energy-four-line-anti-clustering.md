# Genuine anti-clustering and four-line \(p\)-adic interpolation

18 December 2026 UTC. **An unconditional statement on the extremal
true equality law and a local interpolation calculation.** This
does not bound the remaining fourth moment. It tests using only
the prime-wise proportion of words landing on any of the four
actual coordinate lines, without their actual higher residues.

## 1. True endpoint incidence cannot macro-cluster without a power cost

Fix \(y=(\log X)^{3/2}\), and let \(E(U;y)\) be the ordinary
additive energy of the full positive \(y\)-friable stock up to the
real height \(U\). If \(E(X;y)\ge X^{\beta+\delta}\) with fixed
\(2/3<\beta<3/4\) and \(\delta>0\), choose \(1\le T\le X\) maximizing
\(E(T;y)/T^\beta\). The quotient is at least \(X^\delta\); since
\(E(T;y)\le T^3\), \(T\ge X^{\delta/(3-\beta)}\). Thus the frozen
cutoff remains on the same logarithmic scale. At this height,
\[
 E(U;y)\le E(T;y)(U/T)^\beta\qquad(1\le U\le T).
\]
One may also start from a large energy on the desired dyad,
since the full positive stock contains it. This last step does
not assert an extremal comparison for an even-only quotient
stock.

Give the actual ordered words \(W=(n_1,n_2,n_3,n_4)\),
\(n_1+n_2=n_3+n_4\), at height \(T\) the uniform probability law
\(\mu\). Put \(\Lambda(W)=\operatorname{lcm}(n_1,n_2,n_3,n_4)\).
For any actual divisor specifications \(D_i\mid n_i\), Fourier
Hölder on the original equality gives
\[
 \mu(D_i\mid n_i\text{ for all }i)
       \le\prod_{i=1}^4 D_i^{-\beta/4}.
\]
In fact the sum restricted to multiples of \(D_i\) has fourth
moment \(E(T/D_i;y)\): divide by \(D_i\) and use dilation
invariance of the entire angular integral. Specifications with
\(D_i>T\) or nonfriable \(D_i\) are empty. The bound does not
require independent slots and includes diagonal words.

For a \(y\)-friable \(D\mid\Lambda(W)\), allocate each full
prime power of \(D\) to an actual slot containing it. There are
at most \(4^{\omega(D)}\) allocations, all with \(\prod D_i=D\).
Consequently \(\mu(D\mid\Lambda)\le4^{\omega(D)}D^{-\beta/4}\).

Let \(m\ge2\) be fixed, let \(W_1,\ldots,W_m\) be independently
drawn under \(\mu\), and set \(G_m=\gcd(\Lambda(W_1),\ldots,
\Lambda(W_m))\), \(\gamma_m=m\beta/4-1/3>0\). The divisor expansion
with a positive term for \(D=G_m\) gives
\[
 \mathbb E_\mu G_m^{\gamma_m}
 \le \sum_{D\in S(y)}4^{m\omega(D)}D^{-1/3}
 =\prod_{p\le y}\left(1+\frac{4^m p^{-1/3}}{1-p^{-1/3}}\right)
 \le \exp(O_m(\log T/\log\log T)).
\]
The last estimate is the prime-counting bound
\(\sum_{p\le y}p^{-1/3}\ll y^{2/3}/\log y\), with \(y\) frozen
and \(T\ge X^c\). In particular the tail at \(G_m\ge T^\rho\)
is \(T^{-\gamma_m\rho+o(1)}\), for each fixed \(\rho>0\).

This moment controls **any** clusters \(C_i\) of true words
chosen after seeing the whole stock, including restrictions to
actual sum rows, actual residues or genuine private marks.
If their masses are \(\mu(C_i)\) and the draws are independently
conditioned to their respective clusters, set
\(f_i(p,a)=\Pr(p^a\mid\Lambda(W_i)\mid W_i\in C_i)\).
Independence is only between the words, never between their slots.
Jensen and the positive unrestricted moment show that
\[
 \sum_{p,a\ge1}\log p\,\prod_{i=1}^m f_i(p,a)
   = \mathbb E[\log G_m\mid W_i\in C_i\ \forall i]
   \le
   \min\left(4\log T,\,
   \frac{\sum_i\log(1/\mu(C_i))
                  +O_m(\log T/\log\log T)}{\gamma_m}\right).
\]
Hence for a common cluster of mass \(T^{-o(1)}\), the squared
prime-power incidence budget is \(o(\log T)\). More quantitatively,
if it is at least \(\sigma\log T\) for fixed \(\sigma>0\),
then that cluster has mass at most
\(T^{-(\beta/2-1/3)\sigma/2+o(1)}\).
The fixed-\(m\) higher-order statement does not assume that
the same prime belongs to the same slot in all words.

## 2. Quadratic sharpness of the local four-line support weight

For a literal equal-sum word, in primitive projective coordinates
the four actual roots are proportional to the linear forms
\(x,y,z,x+y-z\) on \(\mathbf P^2\).
Fix an odd prime \(p>d+4\) and a homogeneous degree \(d\).
Write \(R_h\) for the degree-\(h\) space in three variables,
zero if \(h<0\), \(N=\dim R_d\), and let \(F\) be the product
of the four forms. Its four distinct reduction lines have no
triple intersection. Choose over \(\mathbb Z_p\) a complement
\(V_h\) to \(F R_{h-4}\) inside \(R_h\) by lifting a basis of
the corresponding mod-\(p\) quotient. The column basis
\[
              F^j V_{d-4j}\qquad(0\le j\le d/4)
\]
has weight \(j\) repeated \(\dim R_{d-4j}-\dim R_{d-4j-4}\)
times. For \(K\le N\) evaluation rows lying on at least one
of the four lines modulo \(p\), Laplace expansion over those
rows forces valuation at least the sum \(s(K)\) of the
\(K\) smallest column weights.

For **this incidence datum alone** the bound is sharp. Let \(P\)
be a mod-\(p\) point on exactly one line. A transverse lift of
that point can make \(F(\widetilde P)/p=t\) take every value of
\(\mathbb F_p\). After dividing the good rows' column of weight
\(j\) by \(p^j\), the evaluations on these pairs \((P,t)\) are
\(t^j g_j(P)\), \(g_j\in V_{d-4j}\).
If a linear combination vanishes on all such pairs, polynomial
interpolation in \(t\) forces all \(g_j(P)=0\). Each line has
\(p-2>d\) exclusive projective points, so the homogeneous
polynomials vanish identically on all four lines, hence are
divisible by \(F\). The complements then make the combination
zero. Thus one can choose \(K\) good rows whose minor on a
minimum-weight set of columns becomes a unit after scaling.
The wedge of these rows divided by \(p^{s(K)}\) is nonzero
modulo \(p\). Off-union affine evaluations span the full dual:
there are at least \(p^2-4p>dp\) such points, and a nonzero
polynomial of degree at most \(d\) has at most \(dp\) affine zeros.
Choose the remaining off-union rows to pair nontrivially with the
leading wedge. The valuation is then exactly \(s(K)\).

For \(K/N=f\), this sum is \(O(f^2d^3)\): it is zero for
\(K\le\dim R_d-\dim R_{d-4}\), and its small-fraction leading term
is \(f^2d^3/32\) when \(f\to0\) and \(fd\to\infty\). For example,
the largest used layer satisfies \(j_*/d=(1-\sqrt{1-f})/4+O(1/d)\);
integrating the layer multiplicity \(4(d-4j)+O(1)\) gives the
leading term, with discretization error \(O(fd^2)\) in this
small-fraction regime.

Keeping the **four individual line occupancies** does not change
the sparse order. For \(d\ge16\) and \(1\le K\le d^2/32\), allow
any prescription of the four line counts totaling \(K\).
Use weights \(0\le j\le J=\lceil4K/d\rceil-1\).
The restricted scaled evaluations from any single line span rank
\(\sum_{j\le J}(d-4j+1)\ge K\) on those columns: restriction of
\(V_{d-4j}\) to that line is surjective, because the discarded
multiples of \(F\) already restrict to zero, and the same
point/interpolation argument computes the rank. Greedily choose
rows of the prescribed line types, each independent of the
previous rows on these columns after scaling. Some \(K\)-minor
then has valuation at most \(KJ\ll K^2/d\). Use the least
valuation of all good-row minors to normalize the wedge; the same
off-union spanning argument completes the determinant without
raising that valuation.

This local calculation neither uses nor constructs a global
nonsmooth countermodel. Its sharpness concerns the information
available from the line occupancies, not from actual residue
values, heights, or compatibility across primes. It makes no
sharpness claim for \(p\) comparable to or below the degree \(d\).

## 3. What is left

The usual archimedean determinant cost at homogeneous degree
\(d\) is \(O(dN\log T)\). At the true extremal scale, the average
squared prime-power occupancy in any cluster that retains
subpower mass is \(o(\log T)\), including all four actual
line-label counts through their union. For example, averaging
the occupancy squared over \(N\) independent points in the
cluster adds at most \(O(\log T/N)\) from the sample diagonal,
since \(\Lambda\le T^4\). Thus relying just on the quadratic
line-support contribution cannot force the macroscopic divisibility
that this determinant comparison would need. Exceptional correlated
batches, extra higher-residue coincidences, or a genuinely smaller
archimedean determinant are not controlled by this calculation.
No energy upper bound for general true words follows.
