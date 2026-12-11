# Genuine superlinear native matches at the dense fifth scale, before conditional crossing

For the ordinary pure-cube interval \(A=[1,H]\) the following is true for every fixed \(1<a<b<3\). Sum actual original same-level pairs over the primes \(H^a\le p\le H^b\) dividing their **nonzero exact binary-score difference**. Then the marked count is
\[
                (\log(b/a)+o(1))\,T_8([1,H]).
\]
Restricting to rational split primes \(p\equiv1\bmod3\) multiplies the limit constant by \(1/2\). One may impose the ordinary actual properness exclusions without changing the limit. In particular \(\gg H^5\) distinct proper true octets carry a witness in a fixed-power **superlinear** bank; each octet is counted under only \(O(1)\) bank primes. Pure dilation delivers the same conclusion on genuine primitive critical-height inputs after at most a harmless one-root pad.

This does **not** require \(p\nmid c\), transverse affine reduction or a nonzero exit in either third binary score. Nor does it give word equidistribution at each matched \((c,p)\). It is the marginal old-pair fact missing from mere dense-level Jensen once \(p\) exceeds the number of old owners per level: it uses a true-lag \(L^2\) approximation and counts original off-diagonal words, not the Jensen diagonal. It complements rather than upgrades the [unthinned character-gap weighted endpoint](support-fifth-scale-weighted-native-kummer-gap.md) for sublinear primes.

## 1. Approximate the correct true-lag coefficient in square mean

Write \(F_H(\theta)=\sum_{1\le x\le H} e(x^3\theta)\) and
\[
    R_H(k)=[e(k\theta)]|F_H(\theta)|^4
\]
for ordered true differences of two genuine binary cube scores. Two blocks with the same \(k\), read with opposite signs in the full score, give the original exact equality \(c(X)=c(Y)\) and binary lag \(k\). Thus \(T_8=\sum_k R_H(k)^2\) with the original multiplicities, and \(|k|\le2H^3\). The exact zero-lag has \(R_H(0)=O(H^{2+o(1)})\) by the binary divisor, but it is essential not to multiply it by the number of bank primes.

Here is the actual eighth-order input; it is stronger than the global Hua upper and does **not** use a Waring asymptotic at a larger number of variables. In [Boklan, *A reduction technique in Waring's problem, I*, main theorem and Lemma F](https://matwbn.icm.edu.pl/ksiazki/aa/aa65/aa6524.pdf), take all eight generating functions equal to the full ordinary cubic sum of length \(H\). Lemma F supplies the required \(H^{3/4}(\log H)^{O(1)}\) maximum on the complement of the large major arcs \(q\le H^{3/4},\,|q\theta-a|\le H^{-9/4}\). Thus the actual **absolute eighth integral** over that complement is \(\ll_\epsilon H^5(\log H)^{-3+\epsilon}\); see also the matching \(\mathfrak M\) in [Brüdern–Wooley, *The asymptotic formulae in Waring's problem for cubes*, (2.1), (2.5), (2.8)](https://www.math.purdue.edu/~twooley/publ/5cubes3.pdf#page=4). Their (2.5) on these large arcs gives
\[
 |F_H(\theta)|\ll H\psi(q)(1+H^3|\theta-a/q|)^{-1/3},
 \qquad \psi(q)\ll_\epsilon q^{-1/3+\epsilon}.
\]
Sum the eighth integral of the large arcs with \(q>Q\): after the change of variable \(t=H^3(\theta-a/q)\), it is \(\ll H^5\sum_{q>Q}q\psi(q)^8\ll_\epsilon H^5Q^{-2/3+\epsilon}\). For \(q\le Q\) but \(H^3|\theta-a/q|>Q\) the tail in \(t\) is \(\ll Q^{-5/3}\) times the convergent same denominator sum. Therefore the fixed-\(Q\) \(L^8\) tail indeed tends to zero after first sending \(H\to\infty\), then \(Q\to\infty\), exactly for the true eighth power. These same estimates upper bound \(T_8\ll H^5\), and the score span and Cauchy give the matching lower bound. The argument concerns only the ordinary full interval, not sparse inputs or growing-modulus restricted sums.

For fixed \(Q\) and sufficiently large \(H\) these arcs are disjoint on the circle. Set \(v(t)=\int_0^1e(tu^3)\,du\), and let \(\Phi_{Q,H}\) be the sum over these fixed-order arcs of
\[
       H^4 |S(q,a)/q|^4\,|v(H^3(\theta-a/q))|^4 ,
       \qquad S(q,a)=\sum_{x\bmod q} e(ax^3/q).
\]
On each arc the ordinary progression Riemann sum is \(F_H=H(S/q)v+O_Q(1)\); the squared integral of the error in its fourth absolute power is \(o_Q(H^5)\). Off the arcs \(\Phi=0\). Parseval therefore gives
\[
     \sum_k|R_H(k)-\widehat\Phi_{Q,H}(k)|^2
          \le H^5\bigl(o_Q(1)+o_{H;Q}(1)\bigr).
\]
Here \(o_Q(1)\to0\) as \(Q\to\infty\), and each \(o_{H;Q}(1)\to0\) with \(Q\) fixed. No interchange of the two limits is required. The approximant is explicit:
\[
      \widehat\Phi_{Q,H}(k)=H\,A_Q(k)\,J_Q(k/H^3),
\quad
      A_Q(k)=\sum_{\substack{q\le Q\\(a,q)=1}}
                |S(q,a)/q|^4e(-ak/q),
\quad J_Q(t)=\int_{-Q}^Q |v(u)|^4e(-ut)\,du .
\]
The first factor after \(H\) is periodic in a fixed integer modulus, and the last is a fixed continuous function on any bounded real interval.

## 2. Large-prime incidence is a bounded test on these (nonzero) true lags

Put \(w_H(0)=0\), and for \(0<|k|\le2H^3\) put \(w_H(k)=\sum_{H^a\le p\le H^b}1_{p\mid k}\), optionally restricting to split primes. The uniform bound \(w_H(k)=O_a(1)\) comes from the polynomial **integer** lag height (it fails at \(k=0\), hence the definition). For any fixed modulus \(m\), residue \(u\), and fixed real interval \(I\subset[-2,2]\), CRT gives
\[
  \sum_{\substack{k/H^3\in I\\k\equiv u\bmod m\\k\ne0}}w_H(k)
       ={H^3|I|\over m}\sum_{H^a\le p\le H^b}{1\over p}
             +O_m(H^b).
\]
For sufficiently large \(H\) none of the primes divides fixed \(m\); omitting \(k=0\) costs at most one count per prime, within the displayed error. The error is \(o(H^3)\) since \(b<3\). Mertens (also in the fixed progression \(1\bmod3\) in the split case) makes the reciprocal sum tend to the advertised constant \(\vartheta\). Step-function approximation then gives the same averaging formula against every fixed-modulus periodic factor times a continuous test of \(k/H^3\); bounded \(w_H\) controls the approximation. In particular
\[
 \sum_{|k|\le2H^3}w_H(k)\,|\widehat\Phi_{Q,H}(k)|^2
      =\vartheta\sum_{|k|\le2H^3}|\widehat\Phi_{Q,H}(k)|^2+o_Q(H^5)
\]
for fixed \(Q\). The periodic modulus is the lcm of the fixed denominator menu, and no estimate depends on it uniformly.

On the same true lag range, Cauchy and the boundedness of \(w_H\) replace either square weight \(|\widehat\Phi|^2\) by \(R_H^2\) at a cost \(H^5(o_Q(1)+o_{H;Q}(1))\), using the square-mean approximation and \(\ell^2\) norms \(O(H^{5/2})\). Now let \(H\) and then \(Q\) grow. This proves \(\sum_k w_H(k) R_H(k)^2=(\vartheta+o(1))T_8\) entirely on the genuine lag coefficients. There is no assumption that typical individual original levels have more than \(p\) vertices.

All original improper edge families in the [private-prime endpoint, §2](support-fifth-scale-genuine-private-prime-clique.md#2-one-actual-level-with-hereditary-all-prime-density-and-proper-pairs) have total \(o(H^5)\) on this dense interval, so their positive weighed cost is still \(o(H^5)\). The same proof applies to physical signed 2+2 recuts by fixing the raw slots before counting. To put the original roots at height \(M\asymp H^2\), dilate the pure interval by \(D\asymp H\); no prime in the bank divides \(D\), so precisely the same real differences are marked after multiplying by \(D^3\). Adjoining \(1\) changes the full eighth count and the marked count by \(o(H^5)\), by the seventh moment bound and \(O(1)\) marks per nonzero lag. The dense critical endpoint also therefore has this actual mass.

The next gap is **joint**, not a shortage of superlinear marked old words. This proof averages only the true lag \(k\). For example, writing \(a_k(t)=r_2(t)r_2(t+k)\) with \(r_2\) the real binary representation count, the condition \(p\mid c\) within \(p\mid k\) is an extra equality of residue cells of the two \(a_k\)-blocks. The scalar \(R_H(k)=\sum_t a_k(t)\) controls their whole weighted product, but not those finer cells, or the distribution of any actual word \(c+h\beta\) inside each such cell. The main weighted superlinear crossing and character-boundary questions remain.
