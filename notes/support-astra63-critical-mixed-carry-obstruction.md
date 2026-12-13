# A full mixed bottom bank on genuine critical cubic roots without a large-ledger hypothesis

**Obstruction to a local-only proof, not a counterexample to the scalar conjecture.**
A complete genuine high-angle bank on one mixed denominator can coexist with
raw and score injectivity modulo \(p^2\), balanced raw rows, and normally
spread small auxiliary congruence labels. The example does not supply the
large real \(H(d)\), the true low-fold hypothesis, or an entire typical
bank of independently varying \(p\)'s. In particular it does not contradict
the previous [exact positive-ledger product construction](support-astra63-subcritical-native-and-product-combs.md).
It is at \(n\asymp p^{3/2}\), distinct from the [fourth-digit separation at a different density](support-astra63-fourth-digit-asymptotic-modular-exact-separation.md).

## Statement

Fix \(f\in\mathbb Z[X]\) of degree three, a constant \(\epsilon>0\), a large
prime \(p\), and any integer \(1\le Q\le p^{1/2-\epsilon}\) coprime to \(p\).
Put \(D=p^4Q\) and \(M=p^3\). There exist an actual set
\(X\subset[1,M]\), \(n=\lfloor p^{3/2}\rfloor\), and a unit \(u\bmod D\)
such that:

1. \(x\mapsto f(x)\bmod p^2\) on \(X\) is injective (hence so is
   \(x\bmod p^2\)). There are \(p^{1-o(1)}\) occupied raw rows
   \(x\bmod p\), each with \(p^{1/2+o(1)}\) roots; row sizes differ by
   at most one. All roots used have \(f'(x)\not\equiv0\bmod p\).
2. For \(F(t)=\sum_{x\in X}e(t f(x))\), take the **same** \(d=u/D\).
   For every \(0\le j<pQ\),
   \[
        |F(j u/D)|,\ |F(j u/D+d)|\ge0.99 n.
   \]
   Writing each true \(j u/D\) as a CRT sum of fractions of denominators
   \(p^4,Q\), its lowest \(p\)-digit and its full \(Q\)-numerator run
   over all \(pQ\) combinations, exactly once. This also covers any
   fixed product of auxiliary prime powers obeying the size bound.
3. If all prime factors of \(Q\) exceed a constant depending on \(f\), we
   can additionally require \(f'(x)\) to be a unit modulo \(Q\) and, for
   every divisor \(q\mid Q\),
   \[
         \#\{x,y\in X:f(x)\equiv f(y)\pmod q\},
         \quad \#\{x,y\in X:x\equiv y\pmod q\}
                  \ \ll\ p^{o(1)}(n+n^2/q).
   \]
   This last assertion is genuine collision control in the auxiliary
   labels, not an assertion about all fixed score folds.

## Construction

Write \(L=p^{o(1)}\) for changing subpower factors. Start with all
\(1\le x\le p^3\) with \(p\nmid f'(x)\) (and with \(f'(x)\) a unit
modulo \(Q\) for assertion 3). The size \(K\) of this alphabet is
\(p^3/L\le K\le p^3\): at \(p\) we omit \(O_f(1)\) base residues and
the optional constraints further omit \(O_f(1)\) residues per prime
factor, so CRT counting over an interval much longer than \(pQ\) gives
the stated fraction.

Take a uniform unit \(U\bmod D\) and an independent uniformly translated
circular interval \(I\subset\mathbb Z/D\) of integer length
\(W=\lfloor p^3/100\rfloor\). Keep \(x\) if \(Uf(x)\bmod D\in I\); write
\(B\) for this random set and \(N_0=\mathbb E|B|=KW/D\), so
\(N_0=p^{2+o(1)}/Q\). For two different roots put \(\Delta=f(x)-f(y)\).
If \(D\nmid\Delta\), put \(g=\gcd(\Delta,D)\). The reduction
\(U\Delta/g\) is uniform in the units modulo \(D/g\). There are at most
\(2\lfloor W/g\rfloor\) eligible nonzero representatives within distance
\(W/g\) of zero. This bound remains valid when there are no eligible
representatives. Consequently the probability the circular distance
between the two scores falls within \(W\) is
\[
       \ll (W/g)/\varphi(D/g)\ll L W/D.
\]
Given this event, the translation of \(I\) still hits the first score
with probability \(W/D\). If \(D\mid\Delta\), use just \(W/D\).
There are at most \(3K\) ordered pairs in the latter class, **including
the diagonal**: already modulo \(p^4\), each target score has at most
three lifts at unit derivative by Hensel, and our raw interval is
shorter than \(p^4\).

For \(q\in\{1,p,p^2\}\), the total before selection of pairs with equal
score modulo \(q\) is at most \(O(K(p^3/q+1))\) by the same regular
root-counting argument. With the optional regularity, for any
\(q\mid Q\) the total is at most \(L K(p^3/q+1)\) by CRT. Thus if
\(C_q(B)\) counts the selected ordered pairs with equal score modulo \(q\),
\[
                  \mathbb EC_q(B)\ll L(N_0+N_0^2/q).
\]
For \(q=1\) this is a second moment of \(|B|\). Paley--Zygmund gives
a probability at least \(1/L\) of \(|B|\ge N_0/2\). By Markov, enlarging
the subpower losses lets us impose all displayed bounds simultaneously
on this event, including all the \(p^{o(1)}\) divisors used in assertion 3.

For such an outcome first thin to one genuine root per score modulo
\(p^2\). By Cauchy at \(q=p^2\) the resulting \(B'\) has at least
\(N_0/L\) roots. All prior pair bounds persist with \(N_0\) replaced by
\(|B'|\) at a subpower cost. Let \(m_r\) count this sample in each raw
class \(r\bmod p\). Since raw equalities imply score equalities,
\(\sum_r m_r^2\ll L|B'|^2/p\). Discard rows of load
\(<|B'|/(2p)\), losing at most half the alphabet; Cauchy shows at least
\(p/L\) rows remain. Let \(R\) be their number. Select
\(\lfloor n/R\rfloor\) or \(\lceil n/R\rceil\) roots per row with total
\(n=\lfloor p^{3/2}\rfloor\). Every remaining row has capacity
\(\gg p/(LQ)\), which is greater than \(n/R\) for large \(p\) by the
fixed \(\epsilon\) slack.

For assertion 3 choose the roots uniformly within each row, with
independent row choices. A distinct pair is retained with probability
at most \(L(n/N_0)^2\), also when the pair is from one row (sampling
without replacement). The expected selected \(q\)-score collision
is at most \(n+L(n/N_0)^2(N_0+N_0^2/q)\ll L(n+n^2/q)\).
Markov with a subpower factor gives a single sample with all these
bounds, and the raw collision count is no larger.

Finally for every \(0\le j\le pQ\), rotate by the phase at the start of
the actual arc \(I\). All arguments in \(F(jU/D)\) then differ from zero
by at most \(2\pi jW/D\le2\pi/100\), proving the common lower bound.
Here all frequencies are **actual angles**, not an independent choice of
phases for the roots. With \(\alpha\equiv jUQ^{-1}\bmod p^4\) and
\(b\equiv jU(p^4)^{-1}\bmod Q\), the true angle is
\(\alpha/p^4+b/Q\bmod1\); its labels
\((\alpha\bmod p,b)\) range bijectively because \(p,Q\) are coprime
and \(j\) runs \(pQ\) consecutive values.

## What this rules out

The high bank has precisely the critical size
\(pQ\asymp D/n^2\). Merely controlling its two projected labels,
requiring true balanced raw rows, borrowing a regular auxiliary CRT
collision estimate on the individual roots, or requiring two genuine
angles \(\theta,\theta+d\) cannot by itself give a contradiction.
The coarse \(p^2\) marks and all auxiliary labels in this example are
honest; exploiting only the leading cubic term of the raw-row Taylor
expansion loses the real upper-digit carry.

It is not asserted that this selection obeys the true score kernel bounds
required for exact comb identities, nor that its integrated \(H(d)\)
is close to \(T_8\) or near \(n^6\). It also lies on one simple
arithmetic angular progression, not outside every convex chart:
receivers that legitimately use a real comb mass or measure may reject
the example without rejecting its individual high points. The
[calibration](../experiments/astra63_subcritical_native_and_product_combs.py)
checks actual selection, the corner phase, and the CRT bijection at
finite sizes; small fixtures do not model the asymptotic row count.
