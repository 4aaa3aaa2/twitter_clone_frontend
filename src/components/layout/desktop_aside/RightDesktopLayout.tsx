import { useNavigate } from "react-router-dom";
import { useTopFiveUsers } from "../../../hooks/queries/useTop5Users.tsx";
import { TermsAndConditions } from "../../entry/TermsAndConditions";
import { UseTempAccountButton } from "../../common/buttons/UseTempAccountButton.tsx";
import { GoogleAuthButton } from "../../common/buttons/GoogleAuthButton.tsx";
import { HorizontalStripedText } from "../../common/HorizontalStripedText";
import { UserSearchResult } from "../../pages/UserSearchResult";
import { AsideContainer } from "./AsideContainer";
import { useCurrentUser } from "../../../hooks/auth/useCurrentUser.tsx";

export function RightDesktopLayout() {
  const { data: currentUser } = useCurrentUser();

  const { data: topUsers } = useTopFiveUsers();

  const navigate = useNavigate();

  return (
    <div className="hidden xl:flex xl:flex-col gap-4 px-10 md:items-start py-3 xl:w-2/3">
      {!currentUser && (
        <AsideContainer>
          <p className="text-xl font-bold">NEW USER?</p>
          <p className="text-twitterTextAlt text-xs">
            Sign up here.
          </p>

          <div className="w-full flex flex-col gap-4 pt-4">
            <GoogleAuthButton>Sign up with Google</GoogleAuthButton>
            <HorizontalStripedText>OR</HorizontalStripedText>
            <UseTempAccountButton />
            <TermsAndConditions />
          </div>
        </AsideContainer>
      )}

      {currentUser && (
        <>
          <AsideContainer>
            <p className="text-xl pl-2 font-bold">You might like</p>
            <div className="w-full flex flex-col pt-4">
              {topUsers?.map((id) => (
                <UserSearchResult userId={id} />
              ))}
            </div>
            <p
              className="pl-2 text-(--color-main) hover:cursor-pointer"
              onClick={() => navigate("/explore")}
            >
              Show more
            </p>
          </AsideContainer>

          <AsideContainer disabled={true}>
            <p className="text-xl font-bold">What's Happening?</p>
            <div className="w-full flex flex-col gap-4 pt-4">
              <div className="w-full flex">
                <div className="w-full flex flex-col">
                  <p className="text-twitterBorder">
                    ABCABC1
                  </p>
                  <p className="font-bold">Topic1</p>
                </div>
              </div>
              <div className="w-full flex">
                <div className="w-full flex flex-col">
                  <p className="text-twitterBorder">
                    ABCABC2
                  </p>
                  <p className="font-bold">Topic2</p>
                </div>
              </div>
              <div className="w-full flex">
                <div className="w-full flex flex-col">
                  <p className="text-twitterBorder">
                    ABCABC3
                  </p>
                  <p className="font-bold">Topic3</p>
                </div>
              </div>
              <div className="w-full flex">
                <div className="w-full flex flex-col">
                  <p className="text-twitterBorder">
                    ABCABC4
                  </p>
                  <p className="font-bold">Topic4</p>
                </div>
              </div>
              <div className="w-full flex">
                <div className="w-full flex flex-col">
                  <p className="text-twitterBorder">
                    ABCABC5
                  </p>
                  <p className="font-bold">Topic5</p>
                </div>
              </div>
            </div>
          </AsideContainer>
        </>
      )}
    </div>
  );
}
