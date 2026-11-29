# Membership-aware congruence test with a marked length

A square detector for an unknown fourth chord retains its length but forgets whether its center actually comes from $A$. This note gives a different exact comparison that **never** forgets the endpoint membership. It is an upper approximation of the original problem, not an independent bound for all sets.

Let $A\subseteq[1,M]$ have $n\ge M^\kappa$ elements for fixed $\kappa>0$. Fix an integral cubic $P$; write $v_i=P(a_i)-P(b_i)$, restrict the first three chord values to be nonzero, and give the fourth chord the orientation $p=a_4-b_4>0$, $v_4\ne0$. Reversing orientation accounts for the other nonzero case; zero-chord families are already bounded separately. Set
\[
 m=v_1-v_2+v_3,\qquad
 \Delta=m-v_4.
\]
All eight endpoints in this note are actual elements of $A$. For a positive length $p$, put $L(p)=|\{(a,b)\in A^2:a-b=p\}|$, and restrict the fourth length if desired to a family with $L(p)\le K\le n$.

Choose primes $\mathcal P\subset[n,2n]$ of size $Z\asymp n/\log n$, and for a product $D$ of $j\in\{1,2\}$ distinct elements of $\mathcal P$, let $T^{\rm mod}_{D}$ count these endpoint tuples with $\Delta=0\bmod pD$. Let $T^{\rm ex}$ be the corresponding exact count. Then
\[
  T^{\rm ex} \ \le\ \mathbb E_D T^{\rm mod}_{D}
       \ \le\ T^{\rm ex}
          +O_{P,\kappa,\eta}\!\left(M^\eta (K+1)n^6/Z^j\right).
\]
With $j=1$ this is at target error if each selected length has at most subpower multiplicity (in particular for ordinary Sidon $A$). With $j=2$ it is at target error for **every** $A$ and all its lengths.

For a tuple with $m\ne0$, the mark $p$ divides $m$ if it contributes to any mod test, since $p\mid v_4$. Fix the first six endpoints; there are only divisor-many $p\mid m$, and at most $K$ final endpoints pairs for each $p$. There are consequently $O_\eta(M^\eta K n^6)$ such candidate tuples before testing $D$. When $\Delta\ne0$, each has only $O_\kappa(1)$ prime factors of the prescribed size in $\Delta/p$, so it passes only $O_\kappa(1)$ distinct product tests. If $m=0$, the sixth moment on $A$ is $O_{P,\eta}(M^\eta n^4)$ by the fourth-moment divisor bound times $\|F\|_\infty^2$; append at most $n^2$ last chords. Here $\Delta=-v_4\ne0$, so use the same divisor budget for $D$. This proves the comparison after averaging.

The associated complete weight at a fixed length and modulus uses the actual last-edge phase. If $Q(m)$ is the first-three-chord weight and $\widehat Q(\alpha)=\sum_m Q(m)e(m\alpha)$, the exact contribution is
\[
 \sum_{p\ge1}\frac1{pD}\sum_{a\bmod pD}
       \widehat Q\!\left(\frac a{pD}\right)
       \sum_{\substack{x,y\in A,\,x-y=p\\P(x)\ne P(y)}}
               e\!\left(-\frac{a(P(x)-P(y))}{pD}\right).
\]
Analogously to the square-sieve method, taking magnitudes of the whole weight too early is not justified as a target estimate. Unlike the enlarged square detector, however, this phase is supported on the genuine endpoints; ambient spare candidate centers do not create a lower bound for it. At macroscopic $p\asymp M$ and $n\asymp\sqrt M$, the zero frequency alone contributes $O(n^6\sum_p L(p)/(pD))=O(n^6/D)$, hence target scale for $j=1$ and smaller for $j=2$. The problem is to bound or cancel the remaining primitive frequencies, with the endpoint information kept intact.


## Frequency cuts that already pay for themselves

The following cuts retain the actual weight above, not its termwise magnitude. Average over two ordered distinct primes $q,r$ and use $D=qr$. For $R\ge1$, let $\mathcal H_R(D)$ be the total Fourier contribution from modes $a\bmod pD$ for which $\gcd(a,p)\ge R$, summed over the possible marked lengths. Then
\[
 \mathbb E_{q,r}|\mathcal H_R(qr)|
    \ll_{P,\kappa,\eta} M^\eta n^5+
                   \frac{M^\eta}{R}T^{\rm ex}.
 \tag{6}
\]
Thus for $R=M^\delta$ with fixed $\delta>0$, the second term can be absorbed, after choosing the intermediate divisor exponent smaller than $\delta$. At macroscopic lengths, this excludes all reduced denominators $pD/\gcd(a,p)$ up to $pD/R$ at the required cost. For ordinary lengths of subpower multiplicity the same estimate follows with just one additional prime.

**Proof.** For each fixed marked $p$, express the cutoff by the exact identities
\[
 1_{\gcd(a,p)\ge R}=\sum_{\substack{d\mid p\\d\ge R}}
      1_{\gcd(a,p)=d},\qquad
 1_{\gcd(a,p)=d}=\sum_{e\mid p/d}\mu(e)\,1_{de\mid a}.
\]
A sub-sum over $de\mid a$ equals $1/(de)$ times the **nonnegative** congruence count with modulus $(p/(de))D$. Take absolute values only after this exact regrouping. Put $u=de$ and $\widetilde p=p/u$. For fixed $p$, the number of splits giving any particular $u$ is at most $\tau(u)$.

The contribution from exact tuples is at most
$\max_{p\le M}\sum_{u\mid p,\,u\ge R}\tau(u)/u$ times $T^{\rm ex}$, which is $O_\eta(M^\eta T^{\rm ex}/R)$. For nonzero $\Delta$ and $m\ne0$, first fix the first six endpoints. Then $\widetilde p$ divides $m$ because $\widetilde p\mid p\mid v_4$, so there are divisor-many choices. For each such divisor, the sum over possible multipliers $u$ of the last-endpoint weight is at most
\[
    \sum_{1\le u\le M/\widetilde p}\frac{\tau(u)}u L(u\widetilde p)
       \ll K (1+\log M)^2 .
\]
Each resulting nonzero $\Delta/\widetilde p$ is divisible by $O_{P,\kappa}(1)$ possible products of two sieve primes. Thus the averaged false contribution here is $O_{P,\kappa,\eta}(M^\eta K n^6/Z^2)$. If $m=0$, choose its six endpoints in at most $O_{P,\eta}(M^\eta n^4)$ ways and the final chord in at most $n^2$ ways, using the divisor-weight sum per marked $p$ in place of the preceding harmonic sum. Again average the nonzero difference using its divisors. Since $K\le n$ and $Z\asymp n/\log n$, (6) follows.

**Avoiding the two sieve primes in the mode.** The whole slice with $q\mid a$ equals $1/q$ times the marked test with modulus $pr$; symmetrically for $r\mid a$. By the one-prime comparison, averaging these slices costs $O_{P,\kappa,\eta}(M^\eta n^5+T^{\rm ex}/n)$. The overlap is also harmless. These statements can be combined with (6): in its Möbius formula intersect $de\mid a$ with $q\mid a$, or with both $q,r\mid a$. Each new prime not already dividing $de$ removes one additional prime test, but at the same time supplies its reciprocal factor $\ll1/n$. Primes already dividing $de$ remove no test and cost no extra factor; the same false-count argument, using the remaining prime choices, gives at most the same $M^\eta n^5$ bound. Thus the remaining modes may be required both to satisfy $(a,qr)=1$ and $\gcd(a,p)<R$, by inclusion-exclusion. No bound for these remaining near-maximal reduced denominators is asserted.

