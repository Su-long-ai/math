# The actual synchronized voltage is second-jet gauge, and no further

**Proved:** on the part of the genuine small-prime barycentric blocks where each compared first free digit is distinct, the old directed B09 graph voltage is a vertex difference modulo \(r^{3m}\). Its next digit can be genuinely nongauge **on one real fixed-\((p,q,t,J)\) block**, with all twelve endpoints private. This is neither a supply of such triangles at the target exponent nor a new unsigned or signed scalar upper.

## 1. Same old marks, same physical voltage

Use the [first-jet calculation](support-literal-native-barycentric-first-jet.md), with actual records \(X_i=(x_i,u_i,y_i,v_i)\), common exact \(t=P(x_i)+P(u_i)-P(y_i)-P(v_i)\), and the two original \(p\mid t,\ q\mid J_i-J_j\), \(J_i=P(x_i)+P(u_i)\). The auxiliary congruences match the four true roots modulo \(R=r^m\) and the signed first and second moments modulo \(R^2\). Assume \(r>3\), \(r\) does not divide the fixed cubic leading coefficient, and the four base roots are distinct modulo \(r\). For one base vertex \(X_0\), the same Vandermonde argument over \(\mathbf Z/R\mathbf Z\) gives a fixed unit direction \(k\) and
\[
 X_i=X_0+R s_i k+R^2 v_i
\]
with \(s_i\in\mathbf Z_r\) and \(v_i\in\mathbf Z_r^4\). Use any one lift of that common barycentric basis, and one consistent lift of each \(s_i\). Only compare vertices for which \(\lambda_{ij}=s_j-s_i\) is an \(r\)-unit, and require \(k_1-k_3\) and \(k_2-k_4\) units (the ordinary first-jet gap exclusions).

Put \(G(X)=P(X_1)-P(X_3)\), and for \(\Delta=(\Delta_1,\Delta_2,\Delta_3,\Delta_4)\), put
\[
 {\cal T}(\Delta)=1-\frac{\Delta_1}{\Delta_1-\Delta_3}
                   -\frac{\Delta_2}{\Delta_2-\Delta_4}.
\]
The actual graph voltage of the original two opposite ports is exactly
\[
 H_{ij}=(G(X_i)-G(X_j)){\cal T}(X_j-X_i). \tag{1}
\]
Indeed this is the already-audited two-port formula with its original port orientations; its numerator in gap form is \((G_i-G_j)(\Delta_3\Delta_4-\Delta_1\Delta_2)\). The form \({\cal T}\) is homogeneous of degree zero and is unchanged on reversing the difference, making (1) antisymmetric. No arbitrary vertex label is substituted on the left side.

## 2. The third-order calculation and its actual gauge

Set \(a=DG_{X_0}k\), and \(b_i=DG_{X_0}v_i+\frac12D^2G_{X_0}(k,k)s_i^2\); so \(G(X_i)=G(X_0)+Ra s_i+R^2 b_i+O(R^3)\). Let \(\tau=D{\cal T}_k\) and \(\Psi=D^2{\cal T}_k\), and write \(v_{ij}=v_j-v_i\). Because all relevant denominators are \(r\)-units after dividing the common nonzero difference by \(R\lambda_{ij}\), the local Taylor identity is
\[
 {\cal T}(X_j-X_i)={\cal T}(k)+R\,\tau(v_{ij})/\lambda_{ij}
                 +\tfrac12 R^2\Psi(v_{ij},v_{ij})/\lambda_{ij}^2+O(R^3).
\]
Multiplying by the exact difference in (1), and defining the **single actual vertex gauge**
\(\Phi_i={\cal T}(k)G(X_i)+R^2 a\,\tau(v_i)\), gives
\[
 H_{ij}=\Phi_i-\Phi_j-
   R^3\frac{(b_j-b_i)\tau(v_{ij})+
                 \tfrac12 a\,\Psi(v_{ij},v_{ij})}{\lambda_{ij}}
   \pmod{R^4}.                                                   \tag{2}
\]
In particular every closed comparison word using these edges has literal voltage zero modulo \(R^3\). On this restricted common block, a Fourier projector at conductor dividing \(R^3\) is therefore physically present but is **only a diagonal unitary conjugation** at the individual-edge level. It cannot be counted as a power gain. Formula (2) supplies the normalized first possible curl digit modulo \(r\) after the gauge cancels. It does not assert anything for edges that synchronize past the first free digit and hence have a nonunit \(\lambda_{ij}\).

The signs in (2) can also be checked directly on each contribution \(-x/(x-y)\) to \({\cal T}\): if \(s=x-y\) and \(\delta=a-b\), its first derivative in direction \((a,b)\) is \(-a/s+x\delta/s^2\), and its second directional derivative is \(2a\delta/s^2-2x\delta^2/s^3\). No analytic convergence is needed beyond these finite identities over \(\mathbf Z_r\).

## 3. Twelve actual private roots at the same two primes

The [exact arithmetic regression](../experiments/check_support_literal_voltage_barycentric_third_jet.js) constructs the genuinely fixed integer polynomial
\[
 P(X)=10072764365727757X^3-210997376484851182348759X^2
      +774285734100123473719833850287X
\]
and the three ordered records
\[
\begin{aligned}
X_0&=(15772264,7307224,48338,14996729),\\
X_1&=(2170871,13298664,3992226,8233362),\\
X_2&=(2788124,3849250,18129856,13913803).
\end{aligned}
\]
The actual old level on every record is \(t=-601759098742632453402617473391889407\). Here \(p=101,q=107,r=13,R=13\), and the three exact oriented \(h_{ij}=J_i-J_j\) around \(0\to1\to2\to0\) are
\[
105450498523680067564119250238207387,\quad
-3704398414083158068058344044778380825,\quad
3598947915559478000494224794540173438.
\]
Thus \(p\mid t,\ q\nmid t\), and \(q\mid h_{ij}\ne0,\ p\nmid h_{ij}\) on every edge. The twelve roots and their scores are injective up to sign in both original prime fields; both old forward and crossed recut charts are live there. The exact small-prime data have \(s=(0,1,2)\), \(k=(5,4,8,1)\) modulo 13 and \(v_0=0,\ v_1=(1,1,1,7),\ v_2=(0,0,0,1)\) modulo 13. The signed first and second moments agree modulo \(13^2\). The computed literal curl satisfies
\[
 (H_{01}+H_{12}+H_{20})/13^3=8\bmod13,
\]
matching (2), so it is not zero at conductor \(13^4\). The fixture uses no formal-points-to-integers inference: it chooses the actual old prime planes by CRT and then uses the signed moment cross product to obtain one primitive integer cubic giving the displayed common exact level.

**Next usable interface:** to use a higher-conductor signed average, a physical supply or actual test must see the third digit in (2). Neither first/second-jet equality, exact same \(t\), nor retaining both original primes supplies its vanishing. No conclusion on the ambiguous deeper synchronous blocks is implied.
