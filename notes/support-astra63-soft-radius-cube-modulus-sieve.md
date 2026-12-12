# A soft-radius composite cube-modulus sieve up to rank \(o(\log M/\log\log M)\)

**Proved improvement to the missing-modulus part only of the [true cubic occupancy proof](https://github.com/Su-long-ai/math/blob/fbc55d1844ebd407a1808a5ff4a0fb121d6ac577/checkpoints/original-sharp-cubic-occupancy-every-fixed-rank.md#2-a-missing-perfect-power-multiple-in-a-convex-progression).** The raw relation supply and the cost of enlarging by its coefficients remain separate. All readings below are actual integer values of the same linear form; no modular completion is used.

Let \(C\) be the symmetric closed unit ball of a real norm on a space of dimension \(R\), let \(\Gamma\) be an additive subgroup, and let the real linear form \(\pi\) be integer-valued on \(\Gamma\). Suppose the \(B=|\pi(\Gamma\cap C)|\) distinct readings have absolute value at most \(H=M^{C_0}\), \(M\ge3\), \(R\le\log M\). There exists \(d\ge1\) such that the only multiple of \(d^3\) in \(\pi(\Gamma\cap C)\) is zero, with
\[
 d \ \le\ B^{1/3}
      \exp\!\left[O_{C_0}\!\left(R\log\log M+
                              \frac{\log M}{\log\log M}\right)\right]. \tag{1}
\]
In particular the displayed factor is \(M^{o(1)}\) whenever \(R=o(\log M/\log\log M)\). The previously iterated \(9^R\) charge is replaced by a constant per step.

We can first intersect \(C\) with \(\{v:|\pi(v)|\le H\}\). This changes no actual lattice reading in \(C\), and makes \(|\pi(v)|\le H\|v\|\) true on the whole ambient space for the induced norm, not just for the actual finite entries. Define for each \(y\in\pi(\Gamma)\)
\[
 N(y)=\inf_{\pi(v)=y,\,v\in\Gamma}\|v\|,\qquad
 w(y)=\exp[-\sigma (N(y)-1)_+],\qquad \sigma=(C_0+10)\log M .
\]
The infimum need not be attained. It satisfies \(|y|\le HN(y)\) and subadditivity, since actual representatives can approach the two infima before being added. Put \(W_d=\sum_{y:\,d^3\mid y}w(y)\). This weight is 1 on every actual \(C\)-reading, and \(W_d\ge1\) from zero. The total weighted tail with \(N(y)>2\) is \(o(1)\) uniformly in \(d\): in \(j<N(y)\le j+1\) one has at most \(O(H(j+1))\) integers and contribution \(\ll H(j+1)e^{-\sigma(j-1)}\), \(j\ge2\). Every \(N(y)\le2\) has an actual representative in \(3C\); the original volume covering bound with \(L=3\) therefore gives \(W_1\le13^R B+1\).

Take \(P=(\log M)^3\). If \(W_d>\mathcal K+1\), where
\[
          \mathcal K=(1+C_1\sigma (2P)^3)^R
\]
for a large absolute \(C_1\), there are more than \(\mathcal K\) distinct actual readings \(y\) divisible by \(d^3\) with reps in \(3C\). Pack \(3C\) by at most \(\mathcal K\) cells of diameter \(1/(\sigma(2P)^3)\). Their difference in a repeated cell gives an actual \(v\in\Gamma\), \(0\ne\pi(v)\in d^3\mathbb Z\), and \(\|v\|\le1/(\sigma(2P)^3)\). Choose \(p\in[P,2P]\) not dividing this specified \(\pi(v)\): its absolute value is \(\le H\), so the number of forbidden primes is \(O_{C_0}(\log M/\log\log M)\), much smaller than the prime count in the dyad. In particular \(p\nmid d\).

For any \(d p\)-reading \(y\), form the \(p^3\) **actual numbers** \(y+j\pi(v)\), \(0\le j<p^3\). They are all \(d\)-readings, and the map \((y,j)\mapsto y+j\pi(v)\) is injective by reduction modulo \(p^3\) (which determines \(j\)) and then subtraction. By subadditivity,
\[
       N(y+j\pi(v))\le N(y)+1/\sigma,\qquad
       w(y+j\pi(v))\ge e^{-1}w(y).
\]
Sum these retained weights to get the dimension-free reduction
\[
                         W_{dp}\le e\,W_d/p^3 .       \tag{2}
\]
There is no need to put those representatives in a separately counted \(2C\), since the weighted reading cost only changed by \(e\). With \(W_d\ge1\) and \(\log W_1=O_{C_0}(\log M+R)\), the number of iterations is \(O_{C_0}(\log M/\log\log M)\). Their product is at most \(W_1^{1/3}e^{O(\log M/\log\log M)}\), by multiplying (2).

On stopping, there are at most \(\mathcal K+1\) distinct nonzero actual \(d^3\)-readings in \(C\), each of weight 1. A final prime of size \(\asymp(\mathcal K+2)(\log M)^4\) avoids all those integers: each has \(O_{C_0}(\log M)\) distinct prime factors, and the relevant prime interval has more than this union, since \(\log \mathcal K=O(R\log\log M)\) with \(R\le\log M\). Multiplying by this prime kills every nonzero \(C\)-reading. Its factor and \(W_1^{1/3}\) give (1). For bounded initial \(M\) constants may absorb small prime count thresholds. This proves (1) even when \(\Gamma\) is not discrete, provided readings are integers as stated.

## Consequence if the polynomic-size, bounded-coefficient raw problem is solved

For each \(\lambda>0\), suppose every set of at least \(M^\lambda\) distinct true roots in \([-M,M]\) admits a relation of total coefficient \(O_\lambda(1)\) canceling zeroth, first and second moments but not the cube. Then a rank \(R=o(\log M/\log\log M)\) physical progression containing true cubic scores would satisfy the same \(M^\epsilon W^{1/3}\) occupancy for any fixed \(\epsilon>0\). Indeed demand the raw relation only for each modulus \(d\le m/M^\lambda\), by pigeonhole. The coefficient sum enlarges the cut ball by a *fixed* factor \(O_\lambda(1)\), costing \(\exp(O_\lambda(R))=M^{o(1)}\); apply the missing modulus above to that enlarged ball. By physical congruence expansion the missing modulus must exceed \(m/M^\lambda\), so \(m\le M^{\lambda+o(1)}W^{1/3}\), and take \(\lambda<\epsilon\). Thus above the simultaneously proved rank ranges of the other line, the present obstacle is the raw bounded-word supply, not an accumulating dimension factor in the composite sieve. See the [partial bounds for that actual Tarry--Escott question](support-astra63-polynomial-density-short-tarry-escott.md); no proof of its arbitrary-\(\lambda\) premise is asserted.
