# An independent bank of near-optimal shifted power moduli

**Proved finite-loss extension, now superseded for projection density** by the [step-uniform physical extrapolation theorem](https://github.com/Su-long-ai/math/blob/61206379cf31c04c4ea4a6433dd260dd6b8e8998/checkpoints/original-typical-prime-powers-by-physical-extrapolation.md); the older full-digit/relative-fibre proof is recorded here for provenance. Let \(Y\subset[-N^C,N^C]\cap\mathbf Z\) with \(|Y|=N^{b+o(1)}\) and \(|2Y|\le N^{o(1)}|Y|\). For fixed \(\beta>0,\ 0<\eta<\beta\), and \(h\ge1\), there are \(N^{\eta-o(1)}\) distinct integer moduli \(d=N^{\beta+o(1)}\le N^\beta\), pairwise satisfying \(\gcd(d,d')\le N^{\eta+o(1)}\), such that each satisfies
\[
                  |Y\bmod d^h|
                       \ \ge\ N^{\min(b,h\beta-(h-1)\eta)-o(1)}.       \tag{1}
\]
For \(h=1\), the bank has the optimal exponent \(\min(b,\beta)\) with **no** fixed loss. For \(h>1\) at or below the critical exponent \(h\beta=b\), the loss is explicitly \((h-1)\eta\). No primality of \(d\) is asserted. The modulus family does not force a common large factor. Above criticality the ordinary shared-base multiplication construction is already enough whenever independence is not needed.

We use the [original entropy-interpolation theorem](https://github.com/Su-long-ai/math/blob/4beadcbca91d35538a0001db9ce9a0343ba31c78/checkpoints/original-entropy-interpolation-cheap-power-moduli.md) once, to choose a base \(q_0=N^{\beta-\eta+o(1)}\le N^{\beta-\eta}\) whose \(h\)-th power retains \(N^{\min(b,h(\beta-\eta))-o(1)}\) classes. All subsequent digits have **arbitrary integer bases**, and no binary alignment or uniformity of the individual digits is assumed.

## 1. Refill one entropy unit in the exact fibres

Translate so that \(Y\) is nonnegative and has polynomial height. Let \(U\) be uniform on \(Y\), \(m_0=q_0^h\), \(I=|Y\bmod m_0|\), and
\[
         E_c=\{(y-c)/m_0:y\in Y,\ y\equiv c\pmod {m_0}\}
\]
for each occupied canonical residue \(c\). Adding a largest physical fibre to one representative of every class shows
\[
               \max_c |E_c|\cdot I\le |2Y|,
       \qquad \sum_c |E_c|^2\le |Y|\max_c |E_c|.
\]
Let \(t\) range over the integers in \([N^\eta/4,N^\eta/2]\). For a fixed nonzero true difference \(z-z'\) within any \(E_c\), the number of such divisors \(t\) is \(N^{o(1)}\). The collision probability of \(U\bmod(m_0t)\) is exactly
\[
 |Y|^{-2}\sum_c \#\{(z,z')\in E_c^2:\ t\mid z-z'\}.
\]
On averaging over \(t\) it is at most \(N^{-b+o(1)}+N^{-\eta+o(1)}/I\). By Markov, for all but \(o(N^\eta)\) of these \(t\), the Shannon entropy of this reduction, which is at least its collision entropy, is at least
\[
              \big(\min(b,h\beta-(h-1)\eta)-o(1)\big)\log N.         \tag{2}
\]
Indeed one can take a Markov multiplier tending to infinity sufficiently slowly. For \(q=q_0t\), the residue modulo \(m_0t\) is a deterministic function of the residue modulo \(q^h=m_0t^h\). Thus (2) is also a lower bound for \(H(U\bmod q^h)\). This step pays for diagonal pairs separately and uses only one ordinary divisor factor \(t\); it does not pretend that typical divisibility by \(t^h\) has probability \(N^{-h\eta}\).

## 2. Transfer entire low digits, with no conditioning loss

Fix a good \(t\) and its arbitrary base \(q\). Write \(U=T(q)\), \(T(X)=\sum_{i<R}T_i X^i\), with digits \(0\le T_i<q\), and a fixed \(R\ge h\) sufficiently large for the actual height bound. Put \(P_i(X)=X^i\bmod (X-1)^h\) as a vector of \(h\) coefficients. **For \(i<h\) these are the coordinate vectors.** Take \(D\ge R\) independent copies of the entire digit polynomial. Interpolate
\[
 \mathcal B(Z)=\sum_{l=0}^{D-1}\sum_{i=0}^{R-1}P_i T_i^{(l)}Z^{i+l}
              =\sum_{j=0}^{D+R-2} B_jZ^j
\]
at \(s=1,\ldots,D+R-1\). For interior \(R-1\le j\le D-1\), condition further on all \(T_i^{(l)}\) with \(i+l<j\), which determine the earlier coefficients. Now condition on the unselected inputs \(T_i^{(j-i)}\) for \(i\ge h\). The remaining \(h\) inputs are from distinct independent copies, each conditioned only on its own lower digits. By the coordinate-vector property of the \(P_i\)'s, their values are determined by \(B_j\) under this conditioning. Therefore
\[
 H(B_j\mid B_0,\ldots,B_{j-1})
      \ge \sum_{i<h}H(T_i\mid T_0,\ldots,T_{i-1})
      = H(U\bmod q^h).
\]
This is a chain-rule bound on full actual digits, even if the unconditioned \(T_i\)'s depend completely on one another.

At \(s\), let \(V_s(X)=\sum_l s^l T^{(l)}(X)\), \(W_s(X)=V_s(X)\bmod (X-s)^h\). The evaluation \(\mathcal B(s)\) is the coefficient vector of \(W_s(sX)\), and
\[
                       W_s(q)\equiv V_s(q)\pmod{(q-s)^h}.
\]
For fixed \(D,R,h\), the coefficients of \(W_s\) are integers of size \(O_{D,R,h}(q)\). Thus each residue of \(W_s(q)\) modulo \((q-s)^h\) has only \(O_{D,R,h}(1)\) actual values, and each actual value has only \(O_{D,R,h}(1)\) possible coefficient vectors by reading coefficients modulo \(q\) successively and dividing. This remains true for negative remainder coefficients. The number of summands that form \(V_s(q)\) is a fixed \(\ell=\sum_l s^l\), with repetitions. For any integer \(q-s>0\),
\[
 |(\ell Y)\bmod (q-s)^h|
       \le |Y\bmod(q-s)^h|\,|(\ell+1)Y|/|Y|,
\]
again by adding a largest fibre of \(Y\) to residue representatives. Plünnecke bounds the final ratio by \(N^{o(1)}\) for fixed \(\ell\).

Interpolation and the sum-entropy upper bound now give
\[
    (D-R+1)H(U\bmod q^h)
          \le\sum_{s=1}^{D+R-1}\log |Y\bmod(q-s)^h|+o_{D,R,h}(\log N).
\]
For each fixed accuracy take \(D\) sufficiently large, then \(N\) large; this is uniform for all the good \(t\)'s in §1. A slowly decreasing accuracy (or a slowly increasing \(D\) by diagonalization) gives some \(s=s_t=N^{o(1)}\) for each good \(t\) with (1) for \(d=q_0t-s_t\). It does not require Plünnecke to work at a prescribed growing fold.

## 3. Separate the physical moduli

The \(t\)'s give distinct \(d\)'s once \(q_0\) exceeds the largest \(s_t\), and \(d\le N^\beta\) by the choice of the interval for \(t\). For distinct selected pairs, every common divisor divides
\[
                 t'(q_0t-s_t)-t(q_0t'-s_{t'})
                           =t s_{t'}-t's_t .
\]
Remove a greedily chosen \(N^{o(1)}\) factor of the family to exclude zero in this expression: for a fixed \((t,s_t)\), each possible \(s_{t'}\) fixes at most one \(t'\) satisfying the equality. The remaining nonzero determinants have size \(N^{\eta+o(1)}\), proving the gcd claim.

For a fixed finite list of inputs and powers one may use a common \(q_0\) from the original theorem, retain the good \(t\)'s simultaneously, and sum the corresponding interpolation deficits if the individual bounds already saturate each input's theoretical maximum. In the general lossy case the conclusion for one common \(s\) has the **sum** of the fixed losses; choosing independently for each input does not prove one common \(s\).

The bank gives divisor decorrelation and an exact optimal h=1 budget. It does not assert that one can take a positive \(\eta\) with subpower loss at \(h\ge2\), rule out the critical near-Sidon raw source, or resolve the eighth moment.

**Branch regression.** [GitHub Actions 49004607208 / job 150729113591](https://github.com/Su-long-ai/math/actions/runs/49004607208/job/150729113591) passed exact normalized-fibre collision accounting, whole-digit entropy transfer in three non-dyadic bases, and the physical gcd-minor check. This is a finite regression of the older construction.
