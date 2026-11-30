# A low-digit cube lift, and its incompatibility across most moduli

This is a counterexample to a *single-modulus* upper bound, with an average exclusion of its particular concentration mechanism. It is not a lower bound on the true integer eighth moment. It does not count only tuples satisfying every public exclusion.

## 1. Exact construction for one prime

Take a prime \(p>3\), \(p\equiv2\bmod3\), and for \(1\le r<p\) let \(a_r\in[1,p-1]\) denote \(r^3\bmod p\). Define
\[
 y_r\equiv -\frac{r^3-a_r}{p}(3r^2)^{-1}\pmod p,\quad
 0\le y_r<p,\qquad x_r=r+py_r .
\]
The inverse is modulo \(p\), and the displayed quotient is an integer. Expansion gives \(x_r^3\equiv a_r\bmod p^2\). Thus \(B_p=\{x_r:1\le r<p\}\subset[1,p^2-1]\) has \(p-1\) distinct roots, all units with distinct residues modulo \(p\). Cubing permutes the units modulo \(p\), so **every distinct-root chord in the core has nonzero score modulo \(p\)**. No claim is made about its gcd with other scores at other primes.

In fact \(B_p\) consists of precisely the roots \(1\le x<p^2\) for which \(1\le (x^3\bmod p^2)<p\): if \(p\mid x\) the remainder is zero, and at each unit residue the linear congruence for \(y\) has the unique lift just given.

The ordinary sums of four of the low remainders lie in \([4,4p-4]\), so their residues modulo \(p^2\) have at most \(4p-7\) possibilities. Lifting to \(p^3\) gives at most \(p(4p-7)\) modular four-sum values. If \(E_8^{(p^3)}\) counts pairs of ordered four-tuples with equal cubic sums modulo \(p^3\), Cauchy gives
\[
 E_8^{(p^3)}(B_p)\ge\frac{(p-1)^8}{p(4p-7)}
                           \gg |B_p|^6 .
\]
The mechanism is a small *middle digit* modulo \(p^2\), not a repeated base residue or a chord divisible by the sieve prime. It differs from packing cube scores inside one top-digit interval modulo \(p^3\).

## 2. One fixed root set cannot have these cores at most moduli

Fix positive constants \(c_0,C_0,C_1\), and let \(A\subseteq[1,C_0P^2]\) with \(n=|A|\ge c_0P\) be fixed as \(m\) varies over the integers in \([P,2P]\). There is an absolute \(\delta>0\) such that outside \(O_{c_0,C_0,C_1}(P^{1-\delta})\) such integers, **every** interval of width at most \(C_1m\) on \(\mathbb Z/m^2\mathbb Z\) contains at most \(O_{c_0,C_0,C_1}(nP^{-\delta})\) of the residues \(x^3\bmod m^2\), \(x\in A\), counting actual roots with multiplicity. The interval may move independently for every modulus. This applies in particular to prime moduli \(m=p\) and to the lift interval \([1,p-1]\).

Here is the derivative argument at this critical range. Write \(e(u)=e^{2\pi i u}\), and take \(1\le h\le P^{1/100}\). Uniformly for \(P^{21/10}\le |D|\le C_0^3P^6\),
\[
 \left|\sum_{P\le m\le2P} e(hD/m^2)\right|
                        \ll_{C_0} P^{1-c},\qquad c=1/3000 .       \tag{1}
\]
For \(f(u)=hD/u^2\) set \(\lambda_k=|hD|P^{-2-k}\). Its \(k\)-th derivative has constant sign and magnitude comparable to \(\lambda_k\) on the interval, with only \(k\)-dependent constants. Choose the least \(k\ge2\) with \(\lambda_k\le P^{-1/100}\); for large \(P\) it is at most five. The classical van der Corput derivative estimate ([Heath-Brown, equation (1)](https://arxiv.org/pdf/1601.04493)) bounds the sum divided by \(P\) by
\[
 O_k\!\left(\lambda_k^{1/(2^k-2)}
              +P^{-2^{2-k}}\lambda_k^{-1/(2^k-2)}\right).
\]
Its first term is at most \(P^{-1/3000}\). For \(k=2\), \(\lambda_2\ge P^{-19/10}\), so the second term is at most \(P^{-1/20}\). For \(3\le k\le5\), minimality gives \(\lambda_k>P^{-1-1/100}\), and the exponent \(-2^{2-k}+(1+1/100)/(2^k-2)\) is less than \(-1/3000\) for all three integers \(k\). This proves (1).

Let \(F_A(\alpha)=\sum_{x\in A}e(\alpha x^3)\). Expanding the square at \(h/m^2\), the pairs with \(|x^3-y^3|<P^{21/10}\) have \(|x-y|\le P^{7/10}\), because \(|x^3-y^3|\ge |x-y|^3\) for positive roots. There are \(O(n(1+P^{7/10}))\) such actual ordered pairs. Using (1) on the remaining pairs proves
\[
 \sum_{P\le m\le2P}|F_A(h/m^2)|^2 \ll_{c_0,C_0} P^{1-c} n^2.      \tag{2}
\]
This reuse of the derivative mechanism in [the cube-bin average](stride-cross-residue-averages.md#3-true-many-modulus-exclusion-of-one-common-cube-bin) is at denominator \(m^2\), where the trivial small-difference pairs already cost a power less **even at \(P\asymp n\)**.

Choose \(H=\lfloor P^{c/4}\rfloor\). By Markov and a union bound in \(1\le h\le H\), all but \(O(P^{1-c/4})\) moduli have \(|F_A(h/m^2)|\le nP^{-c/4}\) throughout this harmonic range. The nonnegative Fejér kernel of bandwidth \(H\) is \(\gg H\) on an arc of radius \(C_1/P\) about zero, since \(H C_1/P=o(1)\). Apply it to \(x^3/m^2\) translated by an arbitrary center. Its constant coefficient is one and all others have absolute value at most one; (2) and the good-modulus bounds then give \(O(n/H+nP^{-c/4})\) roots in that arc, uniformly in the center. This proves the claim (taking \(\delta=c/4\), or any smaller absolute value). The prime number theorem in the fixed progression \(2\bmod3\) makes the excluded integer count a power-small proportion of the available inert primes.

**Consequence for the explicit cores.** For any fixed inert \(p\in[P,2P]\), use \(A=B_p\) and \(C_0=4\). For all but \(O(P^{1-\delta})\) integers \(q\in[P,2P]\), and hence for all but at most this many inert primes \(q\), one has \(|B_p\cap B_q|\ll P^{1-\delta}\). The constants are uniform in the first choice of \(p\). This rules out a common positive-proportion core for typical independent \(p,q\), not for every fixed pair.

## 3. A first-moment bound for the exact unshifted lifts

For the specific lifts in Section 1 one can also count directly per root. Put
\[
 D_P(x)=\#\{m\in[P,2P]\cap\mathbb Z:\ 1\le (x^3\bmod m^2)<m\}.
\]
For every \(1\le x\le C_0P^2\) with \(x^3\ge2P\), we have \(D_P(x)\ll_{C_0}P^{1-c}\) with \(c\) as above. If \(2P\le x^3<P^2\), there are no hits. For \(P^2\le x^3<P^{21/10}\), the decreasing map \(u\mapsto x^3/u^2\) crosses \(O(1+x^3/P^2)\) unit intervals. A hit is within \(1/P\) of an integer and \(|(x^3/u^2)'|\gg x^3/P^3\), so each such neighborhood pulls back to length \(O(P^2/x^3)=O(1)\) and contains only \(O(1)\) integers. This gives \(O(P^{1/10})\) hits. For \(x^3\ge P^{21/10}\), use a Fejér majorant of bandwidth \(\lfloor P^{1/100}\rfloor\) for distance at most \(1/P\) from an integer, and apply (1) harmonic by harmonic. Dividing by the kernel height gives \(O(P^{1-1/100}+P^{1-c})\) hits.

The remaining roots \(x^3<2P\) number \(O(P^{1/3})\); no cancellation is claimed for them. Consequently
\[
 \sum_{\substack{P\le p\le2P\\ p\ {\rm prime},\ p\equiv2\ (3)}}|A\cap B_p|
                          \ll_{C_0} nP^{1-c}+P^{4/3}.
\]
This uses actual root membership in one fixed \(A\), but not its eighth moment. It also illustrates the limit: a union \(B_p\cup B_q\) is one set of critical size with large modular energy at both selected primes, using possibly different cores. The assertions above concern averages and a particular low-digit mechanism. They do not estimate the full modular eighth moment on average, since other modular concentrations need not put many cube residues in a width-\(O(p)\) interval modulo \(p^2\).
